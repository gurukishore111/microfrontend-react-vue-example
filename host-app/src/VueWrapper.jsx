import React, { useEffect, useRef, useState } from "react";
import { createApp } from "vue";

const VueWrapper = () => {
  const ref = useRef(null);
  const [VueButton, setVueButton] = useState(null);

  useEffect(() => {
    // Dynamically import the Vue component from the remote
    import("vueApp/VueButton").then((module) => {
      setVueButton(() => module.default);
    });
  }, []);

  useEffect(() => {
    if (VueButton && ref.current) {
      const app = createApp(VueButton);
      app.mount(ref.current);

      return () => app.unmount();
    }
  }, [VueButton]);

  return <div ref={ref}></div>;
};

export default VueWrapper;
