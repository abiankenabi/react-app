import Contact from "./Contact";


export default function App() {
  return (
    <div className="contacts">
      <Contact 
      img="src/images/Cat.jpeg" 
      name="MR. Whiskerson" 
      phone="(212) 555-1234"
      email="mr.whiskaz@catnap.meow"/>
      <Contact 
      img="src/images/cat2.jpeg" 
      name="Tom"
      phone="(212) 555-5678"
      email="tom@catnap.meow"/>
      <Contact 
      img="src/images/cat3.jpeg" 
      name="Jerry"
      phone="(212) 555-9101"
      email="jerry@catnap.meow"/>
      <Contact 
      img="src/images/cat4.jpeg" 
      name="Spike"
      phone="(212) 555-1213"
      email="spike@catnap.meow"/>
    </div>
  );
}
