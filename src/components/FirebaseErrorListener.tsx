
'use client';

import { useEffect } from 'react';
import { errorEmitter } from '@/firebase/error-emitter';
import { FirestorePermissionError } from '@/firebase/errors';
import { useToast } from '@/hooks/use-toast';

export default function FirebaseErrorListener() {
  const { toast } = useToast();

  useEffect(() => {
    const handlePermissionError = (error: FirestorePermissionError) => {
      console.error('Security Rules Violation:', error.context);
      
      toast({
        variant: "destructive",
        title: "Permission Denied",
        description: `You do not have permission to ${error.context.operation} data at ${error.context.path}.`,
      });

      // In development, we throw to trigger the Next.js error overlay
      if (process.env.NODE_ENV === 'development') {
        throw new Error(
          `Firestore Security Rules Denied: ${error.context.operation} on ${error.context.path}\n\n` +
          `Request Data: ${JSON.stringify(error.context.requestResourceData, null, 2)}`
        );
      }
    };

    errorEmitter.on('permission-error', handlePermissionError);
    return () => {
      errorEmitter.off('permission-error', handlePermissionError);
    };
  }, [toast]);

  return null;
}
