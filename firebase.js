import { initializeApp } from 'https://www.gstatic.com/firebasejs/10.12.2/firebase-app.js';
import { getAuth } from 'https://www.gstatic.com/firebasejs/10.12.2/firebase-auth.js';
import { getFirestore } from 'https://www.gstatic.com/firebasejs/10.12.2/firebase-firestore.js';

const firebaseConfig = {
  apiKey: 'AIzaSyDkem20rduzsqF7AjLRolCgYXFwnaurAWI',
  authDomain: 'wedinf.firebaseapp.com',
  projectId: 'wedinf',
  storageBucket: 'wedinf.firebasestorage.app',
  messagingSenderId: '185485212466',
  appId: '1:185485212466:web:b710c2c2b6a8416549b52b',
  measurementId: 'G-51106T7Y2G'
};

const app = initializeApp(firebaseConfig);

export const auth = getAuth(app);
export const db = getFirestore(app);
