import { useState } from 'react';
import StateExample from './components/StateExample';
import EffectExample from './components/EffectExample';
import CustomHookExample from './components/CustomHookExample';
import ClassLifecycleExample from './components/ClassLifecycleExample';
import MemoExample from './components/MemoExample';
import FetchAxiosExample from './components/FetchAxiosExample';

function App() {
  const [showLifecycle, setShowLifecycle] = useState(true);

  return (
    <div className="app-shell">
      <header>
        <h1>React Hooks Teaching App</h1>
        <p>Examples of state, effects, custom hooks, memoization, and class lifecycle.</p>
      </header>

      <main>
        <section>
          <StateExample />
        </section>
        <section>
          <EffectExample />
        </section>
        <section>
          <MemoExample />
        </section>
        <section>
          <CustomHookExample />
        </section>
        <section>
          <button type="button" onClick={() => setShowLifecycle((prev) => !prev)}>
            {showLifecycle ? 'Hide' : 'Show'} Class Lifecycle Example
          </button>
          {showLifecycle && <ClassLifecycleExample />}
        </section>
        <section>
          <FetchAxiosExample />
        </section>
      </main>
    </div>
  );
}

export default App;
