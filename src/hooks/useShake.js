import { useEffect, useRef } from 'react';
import { Accelerometer } from 'expo-sensors';

const LIMIAR = 1.8; // em g; parado o aparelho marca ~1

export function useShake(ativo, aoAgitar) {
  const callback = useRef(aoAgitar);
  callback.current = aoAgitar;

  useEffect(() => {
    if (!ativo) return;
    let disparou = false;
    Accelerometer.setUpdateInterval(100);
    const assinatura = Accelerometer.addListener(({ x, y, z }) => {
      if (!disparou && Math.sqrt(x * x + y * y + z * z) > LIMIAR) {
        disparou = true;
        callback.current();
      }
    });
    return () => assinatura.remove(); // limpeza do sensor
  }, [ativo]);
}
