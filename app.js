// Import Firebase modules
import { initializeApp } from "firebase/app";
import { getDatabase, ref, push, onChildAdded, serverTimestamp } from "firebase/database";

// Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyCHpZP5W_JCbnAvfocbKna6G5c8xTIp7C0",
  authDomain: "my-chat-8cf7f.firebaseapp.com",
  databaseURL: "https://my-chat-8cf7f-default-rtdb.firebaseio.com",
  projectId: "my-chat-8cf7f",
  storageBucket: "my-chat-8cf7f.firebasestorage.app",
  messagingSenderId: "974925154143",
  appId: "1:974925154143:web:881870a880c462b728d8ea",
  measurementId: "G-0N13279F84"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const db = getDatabase(app);

// Chat functionality
const messageInput = document.getElementById('message-input');
const sendBtn = document.getElementById('send-btn');
const messagesDiv = document.getElementById('messages');

// Send message function
sendBtn.addEventListener('click', () => {
  const message = messageInput.value.trim();
  if (message) {
    push(ref(db, 'messages'), {
      text: message,
      timestamp: serverTimestamp()
    });
    messageInput.value = '';
  }
});

// Receive messages function
const messagesRef = ref(db, 'messages');
onChildAdded(messagesRef, (snapshot) => {
  const message = snapshot.val();
  const messageElement = document.createElement('div');
  messageElement.textContent = message.text;
  messagesDiv.appendChild(messageElement);
  messagesDiv.scrollTop = messagesDiv.scrollHeight;
});