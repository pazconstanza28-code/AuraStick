// Importar Firebase
import { initializeApp } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-app.js"
import { getFirestore } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-firestore.js"
import { getStorage } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-storage.js"

// Configuración de tu proyecto
const firebaseConfig = {
  apiKey: "AIzaSyBbGygo0_oyPdVd4xXJX_2gYK-dQ9qPqiI",
  authDomain: "aurastick-8957c.firebaseapp.com",
  projectId: "aurastick-8957c",
  storageBucket: "aurastick-8957c.firebasestorage.app",
  messagingSenderId: "441766684000",
  appId: "1:441766684000:web:8283d6228e03efc55e6a05"
}

// Inicializar Firebase
const app = initializeApp(firebaseConfig)

// Exportar base de datos y storage
export const db = getFirestore(app)
export const storage = getStorage(app)