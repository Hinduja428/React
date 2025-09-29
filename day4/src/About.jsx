import React from "react";

function About() {
  return (
    <h2>This is the About component (loaded lazily)</h2>
  );
}

export default About;


import React, { Suspense, lazy } from "react";

const About = lazy(() => import("./About"));

function App() {
  return (
    <div>
      <h1>Lazy Loading Example</h1>
      <Suspense fallback={<p>Loading...</p>}>
        <About />
      </Suspense>
    </div>
  );
}

export default App;

