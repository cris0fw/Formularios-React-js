import { useState } from "react";

const FormBoostrapNormal = () => {
  const [form, setForm] = useState({
    username: "",
    email: "",
    password: "",
    sexo: "",
    lenguaje: "",
    deporte: [] as string[],
    edad: 0,
    accept: false,
  });

  const [touch, setTouch] = useState({
    username: false,
    email: false,
    password: false,
    sexo: false,
    lenguaje: false,
    deporte: false,
    edad: false,
    accept: false,
  });

  // handlechange para los inputs
  const handleChange = (
    e:
      | React.ChangeEvent<HTMLInputElement>
      | React.ChangeEvent<HTMLSelectElement>
  ) => {
    const { name, value } = e.target;

    setForm({ ...form, [name]: value });
  };

  // handleChange para checkbox
  const handleChecked = (e: React.ChangeEvent<HTMLInputElement>) => {
    setForm({
      ...form,
      [e.target.name]: e.target.checked,
    });
  };

  const handleCheckedArray = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { value, checked } = e.target;
    let updated = [...form.deporte];

    if (checked) {
      updated.push(value);
    } else {
      updated = updated.filter((dep) => dep !== value);
    }

    setForm({ ...form, deporte: updated });
  };

  // handleBlur para el efecto de validacion
  const handleBlur = (
    e: React.FocusEvent<HTMLInputElement> | React.FocusEvent<HTMLSelectElement>
  ) => {
    const { name } = e.target;

    setTouch({ ...touch, [name]: true });
  };

  //   Validaciones normales con expresiones regulares
  const validateUsername = (value: string) => value.trim().length >= 3;
  const validateEmail = (value: string) =>
    /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);
  const validatePassword = (value: string) => value.length >= 5;
  const validateSexo = (value: string) => value !== "";
  const validateChecked = (value: boolean) => value === true;
  const validateLenguaje = (value: string) => value !== "";
  const validateDeporte = (value: string[]) => value.length > 0;
  const validateEdad = (value: number) => value >= 18;

  const isValid = {
    username: validateUsername(form.username),
    email: validateEmail(form.email),
    password: validatePassword(form.password),
    sexo: validateSexo(form.sexo),
    lenguaje: validateLenguaje(form.lenguaje),
    accept: validateChecked(form.accept),
    deporte: validateDeporte(form.deporte),
    edad: validateEdad(form.edad),
  };

  const isFormValid = Object.values(isValid).every(Boolean);

  // Evento para el formulario
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    setTouch({
      username: true,
      email: true,
      password: true,
      sexo: true,
      lenguaje: true,
      deporte: true,
      edad: true,
      accept: true,
    });

    if (isFormValid) {
      alert("Formulario valido enviando...");
      console.log("datos", form);
    } else {
      alert("Hay errores en el formulario");
    }
  };

  return (
    <form className="formulario" noValidate onSubmit={handleSubmit}>
      {/* username */}
      <div className="mb-3">
        <label htmlFor="username" className="form-label">
          Nombre de usuario
        </label>
        <input
          type="text"
          name="username"
          className={`form-control ${
            touch.username ? (isValid.username ? "is-valid" : "is-invalid") : ""
          }`}
          onChange={handleChange}
          onBlur={handleBlur}
          value={form.username}
          placeholder="ej: juan23_"
        />
      </div>

      <div className="valid-feedback">Nombre valido</div>
      <div className="invalid-feedback">
        El nombre debe tener al menos 3 caracteres
      </div>

      {/* Email */}
      <div className="mb-3">
        <label htmlFor="email">Correo Electronico</label>
        <input
          type="email"
          name="email"
          className={`form-control ${
            touch.email ? (isValid.email ? "is-valid" : "is-invalid") : ""
          }`}
          value={form.email}
          onChange={handleChange}
          onBlur={handleBlur}
          placeholder="ej:juan34@gmail.com"
        />
      </div>

      <div className="valid-feedback">Correo valido</div>
      <div className="invalid-feedback">
        Ingresa un correo electronico valido
      </div>

      {/* Password */}
      <div className="mb-3">
        <label htmlFor="password">Contraseña</label>
        <input
          type="password"
          name="password"
          className={`form-control ${
            touch.password ? (isValid.password ? "is-valid" : "is-invalid") : ""
          }`}
          value={form.password}
          onChange={handleChange}
          onBlur={handleBlur}
          placeholder="*******"
        />

        <div className="valid-feedback">Contraseña valida</div>
        <div className="invalid-feedback">
          La contraseña debe tener al menos 6 caracteres
        </div>
      </div>

      {/* Sexo select */}
      <div className="mb-3">
        <select
          className={`form-select ${
            touch.sexo ? (isValid.sexo ? "is-valid" : "is-invalid") : ""
          }`}
          name="sexo"
          value={form.sexo}
          onChange={handleChange}
          onBlur={handleBlur}
        >
          <option selected value="" disabled>
            Selecciona tu sexo
          </option>
          <option value="masculino">Masculino</option>
          <option value="femenino">Femenino</option>
        </select>
      </div>

      <div className="valid-feedback">Seleccionado correctamente</div>
      <div className="invalid-feedback">Debes seleccionar una opcion</div>

      {/* RADIO BUTTON DE LENGUAJES */}
      <div className="mb">
        <div className="form-check">
          <input
            name="lenguaje"
            type="radio"
            className="form-check-input"
            value="javascript"
            onChange={handleChange}
            onBlur={handleBlur}
          />
          <label className="form-check-label" htmlFor="javascript">
            Javascript
          </label>
        </div>
        <div className="form-check">
          <input
            name="lenguaje"
            type="radio"
            className="form-check-input"
            value="typescript"
            onChange={handleChange}
            onBlur={handleBlur}
          />
          <label className="form-check-label" htmlFor="typescript">
            Typescript
          </label>
        </div>
        {touch.lenguaje && !isValid.lenguaje && (
          <small className="text-danger">Selecciona un lenguaje</small>
        )}
      </div>

      {/* CHECKBOX ELIGE TU DEPORTE */}
      <div className="mb">
        {["futbol", "volley", "natacion", "basketball"].map((dep) => {
          return (
            <div className="form-check" key={dep}>
              <input
                name="deporte"
                type="checkbox"
                className="form-check-input"
                value={dep}
                onChange={handleCheckedArray}
                onBlur={() => setTouch({ ...touch, deporte: true })}
              />
              <label className="form-check-label" htmlFor="javascript">
                {dep.charAt(0).toUpperCase() + dep.slice(1)}
              </label>
            </div>
          );
        })}
        {touch.deporte && !isValid.deporte && (
          <small className="text-danger">Selecciona al menos un deporte</small>
        )}
      </div>

      <div className="mb-3">
        <input
          type="number"
          value={form.edad}
          onChange={handleChange}
          onBlur={handleBlur}
          name="edad"
          className={`form-select ${
            touch.edad ? (isValid.edad ? "is-valid" : "is-invalid") : ""
          }`}
        />

        {touch.edad && !isValid.edad && (
          <small className="text-danger">Seleccione su edad por favor</small>
        )}
      </div>

      <div className="mb-3">
        <div className="form-check">
          <input
            name="accept"
            checked={form.accept}
            onChange={handleChecked}
            onBlur={handleBlur}
            type="checkbox"
            className={`form-check-input ${
              touch.accept ? (isValid.accept ? "is-valid" : "is-invalid") : ""
            }`}
          />
          <label htmlFor="invalidCheck" className="form-check-label">
            Acepto los terminos
          </label>
        </div>
      </div>

      <div className="invalid-feedback">
        Debes aceptar los terminos para continuar
      </div>

      <button type="submit" className="btn btn-primary">
        Enviar
      </button>
    </form>
  );
};

export default FormBoostrapNormal;
