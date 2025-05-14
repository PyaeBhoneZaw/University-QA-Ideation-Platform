import { Button, Tooltip } from "@mui/material";
import AddIcon from "@mui/icons-material/Add";
import React from "react";
import useAcademicYears from "../../hooks/academic-years/useAcademicYears";
interface IdeaSubtmiBtnProps {
  setShowDialog(value: boolean): void;
}

const IdeaSubmitBtn = ({ setShowDialog }: IdeaSubtmiBtnProps) => {
  const { refreshAcademicYears, currentTerm } = useAcademicYears();
  React.useEffect(() => {
    refreshAcademicYears();
  }, []);

  const isEngagementAllowed = new Date(currentTerm?.finalDate) > new Date();

  return (
    <Tooltip title={!isEngagementAllowed ? "Submission period is over!" : ""}>
      <span>
        <Button
          variant="contained"
          color="secondary"
          startIcon={<AddIcon />}
          onClick={() => setShowDialog(true)}
          disabled={!isEngagementAllowed}
        >
          Post idea
        </Button>
      </span>
    </Tooltip>
  );
};

export default IdeaSubmitBtn;
