import React from 'react';
import Welcome from './components/Welcome';
import Counter from './components/counter';
import Toggle from './components/Toggle';

function App() {
    return (
        <div>
            <Welcome name="Student" />
            <Counter initialCount={5} />
            <Toggle />
        </div>
    );
}

export default App;