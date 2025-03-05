import React from "react";
import { ContentContainer } from "../styles/customStyles";
import { useParams } from "react-router-dom";

const IdeaDetails = () => {
  //get route params ideaId
  const ideaId = useParams().ideaId;
  return (
    <ContentContainer>
      <h5>Idea Details</h5>
      <h3>{ideaId}</h3>
    </ContentContainer>
  );
};

export default IdeaDetails;
