import Stack from "@mui/material/Stack";
import CircularProgress from "@mui/material/CircularProgress";

const Loading = () => {
  return (
    <div>
      <Stack spacing={2} direction="row" alignItems="center">
        <CircularProgress size={40} />
      </Stack>
    </div>
  );
};

export default Loading;
