import { Box, Button } from "@mui/material";
import AddIcon from "@mui/icons-material/Add";
interface IdeaSubtmiBtnProps {
  setShowDialog(value: boolean): void;
}

const IdeaSubmitBtn = ({ setShowDialog }: IdeaSubtmiBtnProps) => {
  return (
    <Box display="flex" justifyContent="flex-end" width="100%" mt={3}>
      <Button
        variant="contained"
        color="secondary"
        startIcon={<AddIcon />}
        onClick={() => setShowDialog(true)}
      >
        Post an idea
      </Button>
    </Box>
  );
};

export default IdeaSubmitBtn;
