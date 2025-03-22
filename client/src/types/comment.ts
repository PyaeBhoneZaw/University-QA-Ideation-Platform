export interface CommentDisplay {
  id: number | null;
  ideaId: number | null;
  authorId: number | null;
  content: string | null;
  isAnonymous: boolean | undefined;
  time: string | null;
  author: {
    fullname: string | null;
  };
}

export interface Comment {
  ideaId: number | null;
  content: string | null;
  anonymous: boolean | undefined;
}
