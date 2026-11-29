import { initializeApp } from 'firebase/app'
import { getFirestore } from 'firebase/firestore'

// Configuración pública de la aplicación web; el acceso lo controlan las reglas de Firestore.
const configuracionFirebase = {
  apiKey: 'AIzaSyBaDraPUPzOSt5xKWkGazy9OJUZzMX7cWQ',
  authDomain: 'ministock-firestore.firebaseapp.com',
  projectId: 'ministock-firestore',
  storageBucket: 'ministock-firestore.firebasestorage.app',
  messagingSenderId: '195704888481',
  appId: '1:195704888481:web:6e674f31fe6384be05e4e0',
}

const aplicacion = initializeApp(configuracionFirebase)

export const db = getFirestore(aplicacion)
