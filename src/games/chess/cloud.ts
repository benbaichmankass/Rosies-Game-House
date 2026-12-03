/**
 * Shared game state for async play. Uses the same Firebase project and Google sign-in allowlist as the
 * home dashboard (the game is stored as one doc in its `items` collection, so no extra rules are needed).
 * The Firebase SDK is loaded from the CDN on demand so the rest of the site does not carry it.
 */
const V = '10.14.1';
const CFG = {
  apiKey: 'AIzaSyCxmdLLeqDdj48nEWqJGEEulSTbgZKlWcs',
  authDomain: 'home-dashboard-bs.firebaseapp.com',
  projectId: 'home-dashboard-bs',
  storageBucket: 'home-dashboard-bs.firebasestorage.app',
  messagingSenderId: '238787107763',
  appId: '1:238787107763:web:081f92260b53788ab209c6',
};

export interface GameDoc {
  board: string; turn: 'w' | 'b'; castle: string; ep: number; half: number;
  white: string; black: string;
  over: boolean; result: string; winner: string; lobby?: boolean;
  from: number; to: number; n: number; moves: string[];
  endedAt: number; wins: Record<string, number>; games: number;
}
export interface Cloud {
  onUser(cb: (email: string | null, name: string) => void): void;
  signIn(): Promise<void>;
  signOut(): Promise<void>;
  watch(cb: (d: GameDoc | null) => void, err: (m: string) => void): () => void;
  save(d: GameDoc): Promise<void>;
}

const dyn = (u: string): Promise<any> => import(/* @vite-ignore */ u);

export async function connect(): Promise<Cloud> {
  const [app, auth, fs] = await Promise.all([
    dyn(`https://www.gstatic.com/firebasejs/${V}/firebase-app.js`),
    dyn(`https://www.gstatic.com/firebasejs/${V}/firebase-auth.js`),
    dyn(`https://www.gstatic.com/firebasejs/${V}/firebase-firestore.js`),
  ]);
  // The default app, like the dashboard, so both share one persisted sign-in.
  const fb = app.getApps().length ? app.getApp() : app.initializeApp(CFG);
  const a = auth.getAuth(fb);
  const db = fs.getFirestore(fb);
  const ref = fs.doc(db, 'items', 'chess-main');
  return {
    onUser: (cb) => auth.onAuthStateChanged(a, (u: any) => cb(u?.email ?? null, (u?.displayName || u?.email || '').split(' ')[0])),
    signIn: async () => {
      await auth.setPersistence(a, auth.browserLocalPersistence);
      await auth.signInWithPopup(a, new auth.GoogleAuthProvider());
    },
    signOut: () => auth.signOut(a),
    watch: (cb, err) => fs.onSnapshot(ref, (s: any) => cb(s.exists() ? (s.data() as GameDoc) : null),
      (e: any) => err(e.code === 'permission-denied' ? "This Google account isn't on the access list." : String(e.message || e))),
    save: (d) => fs.setDoc(ref, { ...d, type: 'chess', text: 'Chess game', by: a.currentUser?.email ?? '', ts: fs.serverTimestamp() }),
  };
}
