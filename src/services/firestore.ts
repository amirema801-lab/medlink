import { 
  collection, 
  addDoc, 
  query, 
  where, 
  orderBy, 
  onSnapshot,
  Timestamp,
  serverTimestamp
} from 'firebase/firestore';
import { db, auth } from '../firebase';

export enum OperationType {
  CREATE = 'create',
  UPDATE = 'update',
  DELETE = 'delete',
  LIST = 'list',
  GET = 'get',
  WRITE = 'write',
}

interface FirestoreErrorInfo {
  error: string;
  operationType: OperationType;
  path: string | null;
  authInfo: any;
}

function handleFirestoreError(error: unknown, operationType: OperationType, path: string | null) {
  const errInfo: FirestoreErrorInfo = {
    error: error instanceof Error ? error.message : String(error),
    authInfo: {
      userId: auth.currentUser?.uid,
      email: auth.currentUser?.email,
      emailVerified: auth.currentUser?.emailVerified,
    },
    operationType,
    path
  };
  console.error('Firestore Error: ', JSON.stringify(errInfo));
  throw new Error(JSON.stringify(errInfo));
}

export const saveDailyCheckIn = async (data: {
  feeling: string;
  painLevel: number;
  symptoms: string[];
  notes: string;
}) => {
  if (!auth.currentUser) throw new Error('User not authenticated');
  
  const path = 'dailyCheckIns';
  try {
    await addDoc(collection(db, path), {
      ...data,
      patientUid: auth.currentUser.uid,
      createdAt: serverTimestamp(),
    });
  } catch (error) {
    handleFirestoreError(error, OperationType.CREATE, path);
  }
};

export const saveVitals = async (patientUid: string, vitals: {
  heartRate: number;
  bloodPressure: string;
  temperature: number;
  oxygenLevel: number;
}, notes: string) => {
  if (!auth.currentUser) throw new Error('User not authenticated');

  const path = 'medicalRecords';
  try {
    await addDoc(collection(db, path), {
      patientUid,
      doctorUid: auth.currentUser.uid,
      type: 'vitals',
      title: 'Clinical Vitals',
      description: notes,
      vitals,
      date: serverTimestamp(),
    });
  } catch (error) {
    handleFirestoreError(error, OperationType.CREATE, path);
  }
};

export const subscribeToDailyCheckIns = (patientUid: string, callback: (data: any[]) => void) => {
  const path = 'dailyCheckIns';
  const q = query(
    collection(db, path),
    where('patientUid', '==', patientUid),
    orderBy('createdAt', 'desc')
  );

  return onSnapshot(q, (snapshot) => {
    const data = snapshot.docs.map(doc => ({
      id: doc.id,
      ...doc.data(),
      createdAt: (doc.data().createdAt as Timestamp)?.toDate() || new Error('Invalid date'),
    }));
    callback(data);
  }, (error) => {
    handleFirestoreError(error, OperationType.LIST, path);
  });
};

export const subscribeToMedicalRecords = (patientUid: string, callback: (data: any[]) => void) => {
  const path = 'medicalRecords';
  const q = query(
    collection(db, path),
    where('patientUid', '==', patientUid),
    orderBy('date', 'desc')
  );

  return onSnapshot(q, (snapshot) => {
    const data = snapshot.docs.map(doc => ({
      id: doc.id,
      ...doc.data(),
      date: (doc.data().date as Timestamp)?.toDate() || new Error('Invalid date'),
    }));
    callback(data);
  }, (error) => {
    handleFirestoreError(error, OperationType.LIST, path);
  });
};
