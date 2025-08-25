import { useForm } from "react-hook-form";

const FormBoostrapReactHookForm = () => {
  const {
    register,
    handleSubmit,
    formState: { errors },
    setValue,
  } = useForm();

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
          {...register("username", {
            required: {
              value: true,
              message: "El username es requerido",
            },
            minLength: {
              value: 2,
              message: "Username minimo 2 caracteres",
            },
            maxLength: {
              value: 12,
              message: "Username maximo 12 caracteres",
            },
          })}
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
          {...register("email", {
            required: { value: true, message: "El eamil es requerido" },
            pattern: {
              value: /^[a-z0-9._%+-]+@[a-z0-9*-]+\.[a-z]{2,4}$/,
              message: "El email no es valido",
            },
          })}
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
          {...register("password", { required: true })}
        />
      </div>

      {errors?.password?.message && (
        <span className="text-danger">
          {errors?.password?.message as string}
        </span>
      )}

      {/* Sexo select */}
      <div className="mb-3">
        <select
          className="form-control"
          {...register("genero", {
            required: { value: true, message: "El genero es requerido" },
          })}
        >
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
            className="form-check-input"
            value="javascript"
            {...register("lenguaje")}
          />
          <label className="form-check-label" htmlFor="javascript">
            Javascript
          </label>
        </div>
        <div className="form-check">
          <input
            type="radio"
            className="form-check-input"
            value="typescript"
            {...register("lenguaje")}
          />
          <label className="form-check-label" htmlFor="typescript">
            Typescript
          </label>
        </div>
      </div>

      <div className="mb">
        {["futbol", "volley", "natacion", "basketball"].map((dep) => {
          return (
            <div className="form-check" key={dep}>
              <input
                {...register("deporte")}
                type="checkbox"
                className="form-check-input"
                value={dep}
              />
              <label className="form-check-label" htmlFor="javascript">
                {dep.charAt(0).toUpperCase() + dep.slice(1)}
              </label>
            </div>
          );
        })}
      </div>

      <div className="mb-3">
        <input
          type="number"
          {...register("edad", {
            required: { value: true, message: "La edad es requerida" },
            validate: (value: number) => {
              if (value >= 18) {
                return true;
              } else {
                return "Tienes que ser mayor de 18";
              }
            },
          })}
        />
      </div>

      {errors?.edad?.message && (
        <span className="text-danger">{errors?.edad?.message as string}</span>
      )}

      <div className="mb-3">
        <input
          type="date"
          {...register("date", {
            required: {
              value: true,
              message: "El date tiene que ser requerido",
            },
            validate: (value: string) => {
              const fechaNacimiento = new Date(value);
              const fechaActual = new Date();

              const edad =
                fechaActual.getFullYear() - fechaNacimiento.getFullYear();

              if (edad >= 18) {
                return true;
              } else {
                return "Tiene que ser mayor a 18";
              }
            },
          })}
        />
      </div>

      {errors?.date?.message && (
        <span className="text-danger">{errors?.date?.message as string}</span>
      )}

      <div className="mb-3">
        <input
          type="file"
          onChange={(e) => {
            const file = e.target.files?.[0];
            if (file) {
              setValue("fotoUsuario", file); // 👈 guarda el archivo en RHF
            }
          }}
        />
      </div>

      <div className="mb-3">
        <div className="form-check">
          <input
            type="checkbox"
            {...register("accept", {
              required: {
                value: true,
                message: "acepte los terminos y condiciones",
              },
            })}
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

export default FormBoostrapReactHookForm;
