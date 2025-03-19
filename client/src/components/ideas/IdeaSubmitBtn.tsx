import { Button } from "@mui/material";
import AddIcon from "@mui/icons-material/Add";
interface IdeaSubtmiBtnProps {
  setShowDialog(value: boolean): void;
}

const IdeaSubmitBtn = ({ setShowDialog }: IdeaSubtmiBtnProps) => {
  return (
      <Button
        variant="contained"
        color="secondary"
        startIcon={<AddIcon />}
        onClick={() => setShowDialog(true)}
      >
        Post an idea
      </Button>
  );
};

export default IdeaSubmitBtn;
