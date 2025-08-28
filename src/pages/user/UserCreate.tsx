import { TextField, Button, Box } from "@mui/material";
import { useForm, Controller, type SubmitHandler } from "react-hook-form";

interface IFormInput {
  Name: string;
  Email: string;
  Designation: string;
  Phone: number;
}
const UserCreate = () => {
  const { control, handleSubmit } = useForm<IFormInput>();
  const onSubmit: SubmitHandler<IFormInput> = (data) => {
    console.log(data);
  };
  return (
    <div>
      <Box
        sx={{
          alignItems: "center",
          padding: 2,
          display: "grid",
          textAlign: "center",
          flexDirection: "row",
          gap: 3,
          alignContent: "center",
        }}
      >
        <form onSubmit={handleSubmit(onSubmit)}>
          <Controller
            name="Name"
            control={control}
            rules={{ required: "Name is required" }}
            render={({ field }) => (
              <TextField
                sx={{ mt: 2 }}
                fullWidth
                label="Name"
                variant="outlined"
                {...field}
              />
            )}
          />
          <Controller
            name="Email"
            control={control}
            rules={{ required: "Email is required" }}
            render={({ field }) => (
              <TextField
                sx={{ mt: 2 }}
                fullWidth
                label="Email"
                variant="outlined"
                {...field}
              />
            )}
          />
          <Controller
            name="Designation"
            control={control}
            rules={{ required: "Designation is required" }}
            render={({ field }) => (
              <TextField
                sx={{ mt: 2 }}
                fullWidth
                label="Designation"
                variant="outlined"
                {...field}
              />
            )}
          />
          <Controller
            name="Phone"
            control={control}
            rules={{ required: "phone is required" }}
            render={({ field }) => (
              <TextField
                sx={{ mt: 2 }}
                fullWidth
                label="Phone"
                variant="outlined"
                {...field}
              />
            )}
          />
          <Button sx={{ mt: 2 }} variant="contained" type="submit">
            Submit
          </Button>
        </form>
      </Box>
    </div>
  );
};

export default UserCreate;
