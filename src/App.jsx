import { useState } from "react";
import { CORE_CONCEPTS } from "./data.js";
import Header from "./components/Header/Header.jsx";
import CoreConcept from "./components/CoreConcept.jsx";
import TabButton from "./components/TabButton.jsx";
import { EXAMPLES } from "./data.js";

//This component moved into separate file Header.jsx
// function Header() {
//   return (
//     <header>
//       <img src={reactLogo} alt="Stylized atom" />
//       <h1>React Essentials</h1>
//       <p>
//         Fundamental React concepts you will need for almost any app you are
//         going to build!
//       </p>
//     </header>
//   );
// }

// //Option 1
// function CoreConcept(props) {
//   return (
//     <li>
//       <img src={props.image} alt={props.title} />
//       <h3>{props.title}</h3>
//       <p>{props.description}</p>
//     </li>
//   );
// }

//Option 2
//This component moved into separate file CoreConcept.jsx
// function CoreConcept({ image, title, description }) {
//   return (
//     <li>
//       <img src={image} alt={title} />
//       <h3>{title}</h3>
//       <p>{description}</p>
//     </li>
//   );
// }

function App() {
  // function handleSelect() {
  //   console.log("Hello world - Selected");
  // }

  const [selectedTopic, setSelectedTopic] = useState("components");

  function handleSelect(selectedButton) {
    setSelectedTopic(selectedButton);
    //console.log(selectedButton);
  }

  return (
    <div>
      {/* <header>
        <h1>Hello Nilesh</h1>
      </header> */}
      <Header />
      <main>
        <section id="core-concepts">
          <h1>Core Concepts</h1>
          <ul>
            {/* we can define like this option 1 */}
            {/* <CoreConcept
              img={option1}
              title="Components"
              description="The core UI building block of React."
            /> */}

            {/* we can define like this option 2 */}
            {/* <CoreConcept
              image={CORE_CONCEPTS[0].image}
              title={CORE_CONCEPTS[0].title}
              description={CORE_CONCEPTS[0].description}
            /> */}
            <CoreConcept {...CORE_CONCEPTS[0]} />
            <CoreConcept {...CORE_CONCEPTS[1]} />
            <CoreConcept {...CORE_CONCEPTS[2]} />
            <CoreConcept {...CORE_CONCEPTS[3]} />
          </ul>
        </section>
        <section id="examples">
          <h2>Examples</h2>
          <menu>
            {/* <TabButton onSelect={function() {handleSelect}} >Components</TabButton> */}
            <TabButton onSelect={() => handleSelect("components")}>Components</TabButton>
            <TabButton onSelect={() => handleSelect("jsx")}>JXS</TabButton>
            <TabButton onSelect={() => handleSelect("props")}>Props</TabButton>
            <TabButton onSelect={() => handleSelect("state")}>State</TabButton>

            {/* <TabButton label="Components" />
            <TabButton label="JXS" />
            <TabButton label="Props" />
            <TabButton label="State" /> */}
          </menu>
          {!selectedTopic && <p>Please select a topic.</p>}
          {selectedTopic && (
          <div id="tab-content">
            <h3>{EXAMPLES[selectedTopic].title}</h3>
            <p>{EXAMPLES[selectedTopic].description}</p>
            <pre>
              <code>{EXAMPLES[selectedTopic].code}</code>
            </pre>
          </div>
          )}
        </section>
      </main>
    </div>
  );
}
export default App;