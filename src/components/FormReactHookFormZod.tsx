import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";

interface FormType {
  username: string;
  email: string;
  password: string;
  genero: "masculino" | "femenino";
  lenguaje: "javascript" | "typescript";
  edad: string;
  deporte: ("futbol" | "volley" | "natacion" | "basketball")[];
  file: string;
  date: string;
  accept: boolean;
}

const userSchema = z.object({
  username: z
    .string()
    .min(2, "Username minimo 2 caracteres")
    .max(12, "Username maximo 12 caracteres"),
  email: z.string().email({ message: "Email no valido" }),
  password: z.string().min(6, "Minimo una contraseña de 6 digitos"),
  genero: z.enum(["masculino", "femenino"], {
    error: () => ({ message: "Selecciona un genero" }),
  }),
  lenguaje: z.enum(["javascript", "typescript"], {
    error: () => ({ message: "Selecciona un lenguaje" }),
  }),
  deporte: z.array(z.enum(["futbol", "volley", "natacion", "basketball"]), {
    error: () => ({ message: "Selecciona tu deporte favorito" }),
  }),
  edad: z.string().refine((edad) => !isNaN(parseFloat(edad)), {
    message: "Tienes que digitar un numero",
  }),
  file: z.any().refine((files) => files?.length === 1, {
    message: "Debes subir un archivo",
  }),
  date: z
    .string()
    .refine((obj) => new Date(obj).toString() !== "Invalid Date", {
      message: "Escriba una fecha valida",
    }),
  accept: z.boolean().refine((val) => val === true, {
    message: "Debes aceptar los terminos",
  }),
});

const FormReactHookFormZod = () => {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<FormType>({
    resolver: zodResolver(userSchema),
  });

  const onSubmit = handleSubmit((data) => {
    console.log(data);
  });

  return (
    <form className="formulario mb-5" noValidate onSubmit={onSubmit}>
      {/* username */}
      <div className="mb-3">
        <label htmlFor="username" className="form-label">
          Nombre de usuario
        </label>
        <input
          type="text"
          className="form-control"
          placeholder="ej: juan23_"
          {...register("username")}
        />
      </div>

      {errors?.username?.message && (
        <span className="text-danger">
          {errors?.username?.message as string}
        </span>
      )}

      {/* Email */}
      <div className="mb-3">
        <label htmlFor="email">Correo Electronico</label>
        <input
          type="email"
          className="form-control"
          placeholder="ej:juan34@gmail.com"
          {...register("email")}
        />
      </div>

      {errors?.email?.message && (
        <span className="text-danger">{errors?.email?.message as string}</span>
      )}

      {/* Password */}
      <div className="mb-3">
        <label htmlFor="password">Contraseña</label>
        <input
          type="password"
          className="form-control"
          placeholder="*******"
          {...register("password")}
        />
      </div>

      {errors?.password?.message && (
        <span className="text-danger">
          {errors?.password?.message as string}
        </span>
      )}

      {/* Sexo select */}
      <div className="mb-3">
        <select className="form-control" {...register("genero")}>
          <option selected value="" disabled>
            Selecciona tu sexo
          </option>
          <option value="masculino">Masculino</option>
          <option value="femenino">Femenino</option>
        </select>
      </div>

      {errors?.genero?.message && (
        <span className="text-danger">{errors?.genero?.message as string}</span>
      )}

      {/* RADIO BUTTON DE LENGUAJES */}
      <div className="mb">
        <div className="form-check">
          <input
            type="radio"
            {...register("lenguaje")}
            className="form-check-input"
            value="javascript"
          />
          <label className="form-check-label" htmlFor="javascript">
            Javascript
          </label>
        </div>
        <div className="form-check">
          <input
            type="radio"
            {...register("lenguaje")}
            className="form-check-input"
            value="typescript"
          />
          <label className="form-check-label" htmlFor="typescript">
            Typescript
          </label>
        </div>
      </div>

      {errors?.lenguaje?.message && (
        <span className="text-danger">
          {errors?.lenguaje?.message as string}
        </span>
      )}

      <div className="mb-3">
        <input type="number" {...register("edad")} />
      </div>

      {errors?.edad?.message && (
        <span className="text-danger">{errors?.edad?.message as string}</span>
      )}

      <div className="mb-3">
        {["futbol", "volley", "natacion", "basketball"].map((dep) => {
          return (
            <div className="form-check" key={dep}>
              <input value={dep} type="checkbox" {...register("deporte")} />
              <label className="form-check-label" htmlFor="javascript">
                {dep.charAt(0).toUpperCase() + dep.slice(1)}
              </label>
            </div>
          );
        })}
      </div>

      {errors?.deporte?.message && (
        <span className="text-danger">
          {errors?.deporte?.message as string}
        </span>
      )}

      <div className="mb-3">
        <input type="file" {...register("file")} />
      </div>

      {errors?.file?.message && (
        <span className="text-danger">{errors?.file?.message as string}</span>
      )}

      <div className="mb-3">
        <input type="date" {...register("date")} />
      </div>

      <div className="mb-3">
        <div className="form-check">
          <input
            type="checkbox"
            {...register("accept")}
            className="form-check-input"
          />
          <label htmlFor="invalidCheck" className="form-check-label">
            Acepto los terminos
          </label>
        </div>
      </div>

      {errors?.accept?.message && (
        <span className="text-danger">{errors?.accept?.message as string}</span>
      )}

      <button type="submit" className="btn btn-primary">
        Enviar
      </button>
    </form>
  );
};

export default FormReactHookFormZod;
