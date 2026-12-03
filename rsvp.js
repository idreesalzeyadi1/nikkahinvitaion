import { db } from './firebase.js';
import { doc, serverTimestamp, setDoc } from 'https://www.gstatic.com/firebasejs/10.12.2/firebase-firestore.js';

function getDeviceId() {
  try {
    let deviceId = localStorage.getItem('nikahRsvpDeviceId');
    if (!deviceId || !/^[a-f0-9]{48}$/.test(deviceId)) {
      const bytes = new Uint8Array(24);
      crypto.getRandomValues(bytes);
      deviceId = Array.from(bytes, byte => byte.toString(16).padStart(2, '0')).join('');
      localStorage.setItem('nikahRsvpDeviceId', deviceId);
    }
    return deviceId;
  } catch (error) {
    const storageError = new Error('This browser is blocking local storage. Enable it to submit an RSVP from this device.');
    storageError.code = 'local-storage-unavailable';
    throw storageError;
  }
}

window.saveRSVP = async function (rsvp) {
  const deviceId = getDeviceId();
  await setDoc(doc(db, 'rsvps', deviceId), {
    ...rsvp,
    createdAt: serverTimestamp()
  });
};
