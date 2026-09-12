use reqwest::{Client, blocking};
use std::process::Command;
use std::{
    fs, thread,
    time::{self, Duration},
};

#[derive(serde::Serialize, Debug)]
struct HostData {
    hostname: String,
    operating_system: String,
    kernel: String,
    architecture: String,

    cpu_usage: f64,
    memory_used: u64,
    memory_total: u64,
}

#[derive(Debug, Clone, Copy)]
struct CpuStats {
    total: u64,
    idle: u64,
}

fn read_cpu_stats() -> CpuStats {
    let content = fs::read_to_string("/proc/stat").expect("Konnte /proc/stat nicht lesen");

    let line = content
        .lines()
        .find(|line| line.starts_with("cpu "))
        .expect("CPU-Zeile nicht gefunden");

    let values: Vec<u64> = line
        .split_whitespace()
        .skip(1)
        .map(|v| v.parse::<u64>().expect("Ungültiger CPU-Wert"))
        .collect();

    let idle = values[3] + values[4];
    let total = values.iter().sum();

    CpuStats { total, idle }
}

fn calculate_cpu_usage(previous: CpuStats, current: CpuStats) -> f64 {
    let total_delta = current.total - previous.total;
    let idle_delta = current.idle - previous.idle;

    if total_delta == 0 {
        return 0.0;
    }

    (1.0 - idle_delta as f64 / total_delta as f64) * 100.0
}

fn read_memory() -> (u64, u64) {
    let content = fs::read_to_string("/proc/meminfo").expect("Konnte /proc/meminfo nicht lesen");

    let mut total_kb = 0;
    let mut available_kb = 0;

    for line in content.lines() {
        if let Some(value) = line.strip_prefix("MemTotal:") {
            total_kb = value
                .trim()
                .split_whitespace()
                .next()
                .unwrap()
                .parse::<u64>()
                .unwrap();
        }

        if let Some(value) = line.strip_prefix("MemAvailable:") {
            available_kb = value
                .trim()
                .split_whitespace()
                .next()
                .unwrap()
                .parse::<u64>()
                .unwrap();
        }
    }

    let total_bytes = total_kb * 1024;
    let used_bytes = (total_kb - available_kb) * 1024;

    (used_bytes, total_bytes)
}

fn main() {
    let mut previous_cpu = read_cpu_stats();

    let args: Vec<String> = std::env::args().collect();

    const INTERVAL: Duration = Duration::from_secs(5);

    println!("Worker started");

    let client = reqwest::blocking::Client::new();

    loop {
        thread::sleep(INTERVAL);

        let (data, current_cpu) = get_data(previous_cpu);

        previous_cpu = current_cpu;
        println!("{:#?}", &data);
        let request = client
            .post(&args[1])
            .bearer_auth(&args[2])
            .json(&data)
            .build()
            .unwrap();

        if let Some(auth) = request.headers().get(reqwest::header::AUTHORIZATION) {
            println!("Authorization: {}", auth.to_str().unwrap());
        }
        println!("{:#?}", request);

        let res = client.execute(request);
        println!("{:#?}", res);
        match res {
            Ok(response) => {
                println!("Status: {}", response.status());

                let body = response
                    .text()
                    .unwrap_or_else(|e| format!("Fehler beim Lesen des Bodys: {}", e));

                println!("Body: {}", body);
            }
            Err(e) => {
                println!("Request-Fehler: {}", e);
            }
        }
    }
}

fn get_data(previous_cpu: CpuStats) -> (HostData, CpuStats) {
    let hostname_output = Command::new("hostname")
        .output()
        .expect("hostname fehlgeschlagen");

    let hostname = String::from_utf8_lossy(&hostname_output.stdout)
        .trim()
        .to_string();

    let os = std::env::consts::OS;

    let kernel_output = Command::new("uname")
        .arg("-r")
        .output()
        .expect("uname fehlgeschlagen");

    let kernel = String::from_utf8_lossy(&kernel_output.stdout)
        .trim()
        .to_string();

    let architecture = std::env::consts::ARCH;

    let current_cpu = read_cpu_stats();

    let cpu_usage = calculate_cpu_usage(previous_cpu, current_cpu);

    let (memory_used, memory_total) = read_memory();

    println!("CPU: {:.2}%", cpu_usage);
    println!("RAM: {} / {} bytes", memory_used, memory_total);

    let data = HostData {
        hostname,
        operating_system: String::from(os),
        kernel,
        architecture: String::from(architecture),
        cpu_usage,
        memory_used,
        memory_total,
    };

    (data, current_cpu)
}
