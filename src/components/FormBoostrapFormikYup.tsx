import { useFormik } from "formik";
import * as Yup from "yup";

interface FormValues {
  username: string;
  email: string;
  password: string;
  genero: string;
  lenguaje: string;
  deporte: string[];
  edad: number;
  accept: boolean;
}

const FormBoostrapFormikYup = () => {
  const schema = Yup.object().shape({
    username: Yup.string()
      .min(3, "Minimo 3 caracteres")
      .required("Username requerido"),
    email: Yup.string().email().required("El email es requerido"),
    password: Yup.string()
      .min(6, "Su contraseña debe tener maximo 6 caracteres")
      .required("La contraseña es requerida"),
    genero: Yup.string()
      .oneOf(["masculino", "femenino"], "Deber seleccionar un sexo")
      .required("El sexo es requerido"),
    lenguaje: Yup.string()
      .oneOf(["javascript", "typescript"], "Debes seleccionar un lenguaje")
      .required("El lenguaje es requerido"),
    deporte: Yup.array()
      .min(1, "Debes seleccionar al menos un deporte")
      .required("Debes seleccionar al menos un deporte"),
    edad: Yup.number()
      .required("La edad es requerida")
      .min(18, "Debes ser mayor a 18 años"),
    accept: Yup.boolean().oneOf(
      [true],
      "Debes aceptar los terminos y condiciones"
    ),
  });

  const formik = useFormik<FormValues>({
    initialValues: {
      username: "",
      email: "",
      password: "",
      genero: "",
      lenguaje: "",
      deporte: [],
      edad: 0,
      accept: false,
    },
    validationSchema: schema,
    onSubmit: (values) => {
      console.log(values);
    },
  });

  return (
    <form className="formulario mb-5" noValidate onSubmit={formik.handleSubmit}>
      {/* username */}
      <div className="mb-3">
        <label htmlFor="username" className="form-label">
          Nombre de usuario
        </label>
        <input
          type="text"
          name="username"
          className="form-control"
          placeholder="ej: juan23_"
          value={formik.values.username}
          onChange={formik.handleChange}
          onBlur={formik.handleBlur}
        />
      </div>

      <div className="text-danger">
        {formik.touched.username && formik.errors.username ? (
          <div>{formik.errors.username}</div>
        ) : null}
      </div>

      {/* Email */}
      <div className="mb-3">
        <label htmlFor="email">Correo Electronico</label>
        <input
          type="email"
          name="email"
          className="form-control"
          placeholder="ej:juan34@gmail.com"
          value={formik.values.email}
          onChange={formik.handleChange}
          onBlur={formik.handleBlur}
        />
      </div>

      <div className="text-danger">
        {formik.touched.email && formik.errors.email ? (
          <div>{formik.errors.email}</div>
        ) : null}
      </div>

      {/* Password */}
      <div className="mb-3">
        <label htmlFor="password">Contraseña</label>
        <input
          type="password"
          name="password"
          className="form-control"
          placeholder="*******"
          value={formik.values.password}
          onChange={formik.handleChange}
          onBlur={formik.handleBlur}
        />
      </div>

      <div className="text-danger">
        {formik.touched.password && formik.errors.password ? (
          <div>{formik.errors.password}</div>
        ) : null}
      </div>

      {/* Sexo select */}
      <div className="mb-3">
        <select
          value={formik.values.genero}
          onChange={formik.handleChange}
          onBlur={formik.handleBlur}
          className="form-control"
          name="genero"
        >
          <option selected value="" disabled>
            Selecciona tu sexo
          </option>
          <option value="masculino">Masculino</option>
          <option value="femenino">Femenino</option>
        </select>
      </div>

      <div className="text-danger">
        {formik.touched.genero && formik.errors.genero ? (
          <div>{formik.errors.genero}</div>
        ) : null}
      </div>

      {/* RADIO BUTTON DE LENGUAJES */}
      <div className="mb">
        <div className="form-check">
          <input
            name="lenguaje"
            type="radio"
            className="form-check-input"
            value="javascript"
            checked={formik.values.lenguaje === "javascript"}
            onChange={formik.handleChange}
            onBlur={formik.handleBlur}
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
            checked={formik.values.lenguaje === "typescript"}
            onChange={formik.handleChange}
            onBlur={formik.handleBlur}
          />
          <label className="form-check-label" htmlFor="typescript">
            Typescript
          </label>
        </div>
      </div>

      <div className="text-danger">
        {formik.touched.lenguaje && formik.errors.lenguaje ? (
          <div>{formik.errors.lenguaje}</div>
        ) : null}
      </div>

      <div className="mb">
        {["futbol", "volley", "natacion", "basketball"].map((dep) => {
          return (
            <div className="form-check" key={dep}>
              <input
                name="deporte"
                type="checkbox"
                className="form-check-input"
                value={dep}
                checked={formik.values.deporte.includes(dep)}
                onChange={formik.handleChange}
                onBlur={formik.handleBlur}
              />
              <label className="form-check-label" htmlFor="javascript">
                {dep.charAt(0).toUpperCase() + dep.slice(1)}
              </label>
            </div>
          );
        })}
      </div>

      <div className="text-danger">
        {formik.touched.deporte && formik.errors.deporte ? (
          <div>{formik.errors.deporte}</div>
        ) : null}
      </div>

      <div className="mb-3">
        <input
          type="number"
          value={formik.values.edad}
          onChange={formik.handleChange}
          onBlur={formik.handleBlur}
          name="edad"
        />
      </div>

      <div className="text-danger">
        {formik.touched.edad && formik.errors.edad ? (
          <div>{formik.errors.edad}</div>
        ) : null}
      </div>

      <div className="mb-3">
        <div className="form-check">
          <input
            name="accept"
            checked={formik.values.accept}
            onChange={formik.handleChange}
            onBlur={formik.handleBlur}
            type="checkbox"
            className="form-check-input"
          />
          <label htmlFor="invalidCheck" className="form-check-label">
            Acepto los terminos
          </label>
        </div>
      </div>

      <div className="text-danger">
        {formik.touched.accept && formik.errors.accept ? (
          <div>{formik.errors.accept}</div>
        ) : null}
      </div>

      <button type="submit" className="btn btn-primary">
        Enviar
      </button>
    </form>
  );
};

export default FormBoostrapFormikYup;
