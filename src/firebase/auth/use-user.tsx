
'use client';

import { useEffect, useState } from 'react';
import { onAuthStateChanged, User } from 'firebase/auth';
import { useAuth } from '../provider';
import { doc, onSnapshot } from 'firebase/firestore';
import { useFirestore } from '../provider';

export function useUser() {
  const auth = useAuth();
  const firestore = useFirestore();
  const [user, setUser] = useState<User | null>(null);
  const [userData, setUserData] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    return onAuthStateChanged(auth, (authUser) => {
      setUser(authUser);
      if (!authUser) {
        setUserData(null);
        setLoading(false);
      }
    });
  }, [auth]);

  useEffect(() => {
    if (user && firestore) {
      const userRef = doc(firestore, 'users', user.uid);
      return onSnapshot(userRef, (doc) => {
        if (doc.exists()) {
          setUserData({ ...doc.data(), uid: user.uid });
        } else {
          setUserData(null);
        }
        setLoading(false);
      });
    }
  }, [user, firestore]);

  return { user: userData || user, loading, rawUser: user };
}
