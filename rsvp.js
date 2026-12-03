import { db } from './firebase.js';
import { addDoc, collection, serverTimestamp } from 'https://www.gstatic.com/firebasejs/10.12.2/firebase-firestore.js';

window.saveRSVP = async function (rsvp) {
  await addDoc(collection(db, 'rsvps'), {
    ...rsvp,
    createdAt: serverTimestamp()
  });
};
