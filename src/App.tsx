import { Heading } from './Components/Heading';

import './styles/theme.css';
import './styles/global.css';

export function App() {
  return (
    <>
      <Heading ttr={123} ttr2='string'>
        Hello, React!
      </Heading>
      <p>
        This is a simple React app. Lorem ipsum dolor sit amet, consectetur
        adipiscing elit. This is a simple React app. Lorem ipsum dolor sit amet,
        consectetur adipiscing elit.This is a simple React app. Lorem ipsum
        dolor sit amet, consectetur adipiscing elit.This is a simple React app.
        Lorem ipsum dolor sit amet, consectetur adipiscing elit.
      </p>
    </>
  );
}
