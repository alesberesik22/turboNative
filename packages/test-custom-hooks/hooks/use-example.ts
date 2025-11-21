import { useState, useEffect } from "react";

/**
 * Example hook - replace with your actual hook logic
 */
export function useExample() {
  const [value, setValue] = useState<number>(0);

  useEffect(() => {
    console.log('useExample hook');
    // Your hook logic here
  }, []);

  return { value, setValue };
}

