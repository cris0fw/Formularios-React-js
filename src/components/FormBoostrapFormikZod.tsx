import { FormikProvider, useFormik } from "formik";
import { z } from "zod";
import { toFormikValidationSchema } from "zod-formik-adapter";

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

//1 Defino el esquema de zod
const formSchema = z.object({
  username: z.string().min(3, "El username es requerido"),
  email: z.string().email("Correo electronico invalido"),
  password: z.string().min(6, "Password requerido"),
  genero: z.enum(["masculino", "femenino", ""], {
    errorMap: () => ({ message: "Seleccione su genero" }),
  }),
  lenguaje: z.enum(["javascript", "typescript", ""], {
    errorMap: () => ({ message: "Seleccione su lenguaje" }),
  }),
  deporte: z
    .array(z.enum(["futbol", "volley", "natacion", "basketball"]))
    .min(1, "seleccione su deporte"),
  edad: z
    .number({ invalid_type_error: "La edad debe ser un numero" })
    .int("La edad debe ser un numero")
    .refine((val) => val >= 18, { message: "Debes ser mayor a 18 años" }),
  accept: z.boolean().refine((val) => val === true, {
    message: "Debes aceptar los terminos",
  }),
});

const FormBoostrapFormikZod = () => {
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
    onSubmit: (values) => {
      console.log(values);
    },
    validationSchema: toFormikValidationSchema(formSchema),
  });

  const { errors, values, handleChange, handleBlur, handleSubmit, touched } =
    formik;

  return (
    <FormikProvider value={formik}>
      <form className="formulario mb-5" noValidate onSubmit={handleSubmit}>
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
            value={values.username}
            onChange={handleChange}
            onBlur={handleBlur}
          />
        </div>

        <div className="text-danger">
          {touched.username && errors.username ? (
            <div>{errors.username}</div>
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
            value={values.email}
            onChange={handleChange}
            onBlur={handleBlur}
          />
        </div>

        <div className="text-danger">
          {touched.email && errors.email ? <div>{errors.email}</div> : null}
        </div>

        {/* Password */}
        <div className="mb-3">
          <label htmlFor="password">Contraseña</label>
          <input
            type="password"
            name="password"
            className="form-control"
            placeholder="*******"
            value={values.password}
            onChange={handleChange}
            onBlur={handleBlur}
          />
        </div>

        <div className="text-danger">
          {touched.password && errors.password ? (
            <div>{errors.password}</div>
          ) : null}
        </div>

        {/* Sexo select */}
        <div className="mb-3">
          <select
            className="form-control"
            onChange={handleChange}
            onBlur={handleBlur}
            name="genero"
            value={values.genero}
          >
            <option selected value="" disabled>
              Selecciona tu sexo
            </option>
            <option value="masculino">Masculino</option>
            <option value="femenino">Femenino</option>
          </select>
        </div>

        <div className="text-danger">
          {touched.genero && errors.genero ? <div>{errors.genero}</div> : null}
        </div>

        {/* RADIO BUTTON DE LENGUAJES */}
        <div className="mb">
          <div className="form-check">
            <input
              name="lenguaje"
              type="radio"
              className="form-check-input"
              value="javascript"
              checked={values.lenguaje === "javascript"}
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
              checked={values.lenguaje === "typescript"}
              onChange={handleBlur}
              onBlur={handleBlur}
            />
            <label className="form-check-label" htmlFor="typescript">
              Typescript
            </label>
          </div>
        </div>

        <div className="text-danger">
          {touched.lenguaje && errors.lenguaje ? (
            <div>{errors.lenguaje}</div>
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
          {touched.deporte && errors.deporte ? (
            <div>{errors.deporte}</div>
          ) : null}
        </div>

        <div className="mb-3">
          <input
            type="number"
            value={values.edad}
            onChange={handleChange}
            onBlur={handleBlur}
            name="edad"
          />
        </div>

        <div className="text-danger">
          {touched.edad && errors.edad ? <div>{errors.edad}</div> : null}
        </div>

        <div className="mb-3">
          <div className="form-check">
            <input
              name="accept"
              checked={values.accept}
              type="checkbox"
              className="form-check-input"
              onChange={handleChange}
              onBlur={handleBlur}
            />
            <label htmlFor="invalidCheck" className="form-check-label">
              Acepto los terminos
            </label>
          </div>
        </div>

        <div className="text-danger">
          {touched.accept && errors.accept ? <div>{errors.accept}</div> : null}
        </div>

        <button type="submit" className="btn btn-primary">
          Enviar
        </button>
      </form>
    </FormikProvider>
  );
};

export default FormBoostrapFormikZod;
