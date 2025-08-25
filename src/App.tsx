import "./App.css";
import FormBoostrapFormikYup from "./components/FormBoostrapFormikYup";
import FormBoostrapFormikZod from "./components/FormBoostrapFormikZod";
import FormBoostrapNormal from "./components/FormBoostrapNormal";
import FormBoostrapReactHookForm from "./components/FormBoostrapReactHookForm";
import FormReactHookFormZod from "./components/FormReactHookFormZod";

function App() {
  return (
    <>
      <div className="container mx-auto">
        <div className="my-5">
          <h1>FORMULARIOS BASICOS</h1>
          <FormBoostrapNormal />
        </div>
        <div className="my-5">
          <h1>FORMULARIOS FORMIK + YUP</h1>
          <FormBoostrapFormikYup />
        </div>
        <div className="my-5">
          <h1>FORMULARIO FORMIK + ZOD</h1>
          <FormBoostrapFormikZod />
        </div>
        <div className="my-5">
          <h1>FORMULARIO REACT HOOK FORM</h1>
          <FormBoostrapReactHookForm />
        </div>
        <div>
          <h1>FORMULARIO REACT HOOK FORM + ZOD</h1>
          <FormReactHookFormZod />
        </div>
      </div>
    </>
  );
}

export default App;
