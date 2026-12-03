importScripts('https://www.gstatic.com/firebasejs/13.0.0/firebase-app-compat.js')

importScripts('https://www.gstatic.com/firebasejs/13.0.0/firebase-messaging-compat.js')

firebase.initializeApp({
	apiKey: 'AIzaSyDAPsaYjSaXHXEwt5I1L4f_3tBa0K6YMXU',
	authDomain: 'pushuptrigger.firebaseapp.com',
	projectId: 'pushuptrigger',
	storageBucket: 'pushuptrigger.firebasestorage.app',
	messagingSenderId: '982641502893',
	appId: '1:982641502893:web:4250a308e92bb8d6d67424',
	measurementId: 'G-2G6EYW7P5Q',
})

const messaging = firebase.messaging()
