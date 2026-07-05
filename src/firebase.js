import { initializeApp } from 'firebase/app'
import { getAuth } from 'firebase/auth'
import { getFirestore } from 'firebase/firestore'
import { getStorage } from 'firebase/storage'

const firebaseConfig = {
  apiKey: 'AIzaSyBBzcB-nmTbO6JSwluMMAPon02elCs_UEs',
  authDomain: 'small-react-blog.firebaseapp.com',
  projectId: 'small-react-blog',
  storageBucket: 'small-react-blog.firebasestorage.app',
  messagingSenderId: '171805386109',
  appId: '1:171805386109:web:f50e042374453227c9d814',
  measurementId: 'G-5HKD0FSSSQ',
}

const app = initializeApp(firebaseConfig)
const auth = getAuth(app)
const db = getFirestore(app)
const storage = getStorage(app)

export { auth, db, storage }
export default app
