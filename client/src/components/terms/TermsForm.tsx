import React, { useState, useEffect } from "react";
import { EditorContent, useEditor, Mark, Editor } from "@tiptap/react";
import TextStyle from "@tiptap/extension-text-style";
import StarterKit from "@tiptap/starter-kit";
import Underline from "@tiptap/extension-underline";
import TextAlign from "@tiptap/extension-text-align";
import FontFamily from "@tiptap/extension-font-family";
import {
  Box,
  Button,
  FormControl,
  InputLabel,
  MenuItem,
  Select,
  Typography,
  IconButton,
  CircularProgress,
} from "@mui/material";
import theme from "../../theme/theme";
import useTerm from "../../hooks/terms/useTerm";
import {
  FormatBold as FormatBoldIcon,
  FormatItalic as FormatItalicIcon,
  FormatUnderlined as FormatUnderlinedIcon,
  FormatListBulleted as FormatListBulletedIcon,
  FormatListNumbered as FormatListNumberedIcon,
  FormatAlignLeft as FormatAlignLeftIcon,
  FormatAlignCenter as FormatAlignCenterIcon,
  FormatAlignRight as FormatAlignRightIcon,
} from "@mui/icons-material";
import { showErrorMessage } from "../../utils/toastUtils";

// Custom FontSize Extension
const FontSize = Mark.create({
  name: "fontSize",
  addAttributes() {
    return {
      fontSize: {
        default: null,
        parseHTML: (element) => element.style.fontSize || null,
        renderHTML: (attributes) => {
          if (!attributes.fontSize) return {};
          return { style: `font-size: ${attributes.fontSize}` };
        },
      },
    };
  },
  parseHTML() {
    return [
      {
        tag: "span",
        getAttrs: (node) => {
          if (typeof node === "string") return null;
          const fontSize = node.style.fontSize;
          return fontSize ? { fontSize } : null;
        },
      },
    ];
  },
  renderHTML({ HTMLAttributes }) {
    return ["span", HTMLAttributes, 0];
  },
  addCommands() {
    return {
      setFontSize:
        (fontSize: any) =>
        ({ chain }: { chain: any }) =>
          chain().setMark(this.name, { fontSize }).run(),
      unsetFontSize:
        () =>
        ({ chain }: { chain: any }) =>
          chain().unsetMark(this.name).run(),
    };
  },
});

const Toolbar = ({ editor }: { editor: Editor | null }) => {
  const headings = [
    { level: 1, label: "H₁" },
    { level: 2, label: "H₂" },
    { level: 3, label: "H₃" },
  ];

  const fontSizes = [
    { value: "12px", label: "Small" },
    { value: "14px", label: "Normal" },
    { value: "24px", label: "Large" },
    { value: "36px", label: "Extra Large" },
  ];

  const fontFamilies = [
    { value: "Sans Serif", label: "Sans Serif" },
    { value: "Serif", label: "Serif" },
    { value: "Monospace", label: "Monospace" },
    { value: "Inter", label: "Inter" },
    { value: "Arial", label: "Arial" },
    { value: "Times New Roman", label: "Times New Roman" },
  ];

  const alignments = [
    {
      icon: <FormatAlignLeftIcon />,
      value: "left",
      command: () => editor?.chain().focus().setTextAlign("left").run(),
    },
    {
      icon: <FormatAlignCenterIcon />,
      value: "center",
      command: () => editor?.chain().focus().setTextAlign("center").run(),
    },
    {
      icon: <FormatAlignRightIcon />,
      value: "right",
      command: () => editor?.chain().focus().setTextAlign("right").run(),
    },
  ];

  return (
    <Box
      display="flex"
      flexWrap="wrap"
      flexDirection="column"
      gap={1}
      bgcolor="#e1e1e1"
      p={1}
      borderRadius={1}
    >
      <Box
        display="flex"
        flexDirection="column"
        gap={1}
        bgcolor="#e1e1e1"
        p={1}
        borderRadius={1}
      >
        {/* Row 1: Headings + text styles + alignments */}
        <Box display="flex" flexWrap="wrap" gap={1}>
          {headings.map((heading) => (
            <IconButton
              key={heading.level}
              onClick={() =>
                editor
                  ?.chain()
                  .focus()
                  .unsetMark("fontSize")
                  .toggleHeading({ level: heading.level })
                  .run()
              }
              sx={{
                textTransform: "none",
                flex: "0 0 auto",
                color: editor?.isActive("heading", { level: heading.level })
                  ? "common.white"
                  : "text.primary",
                backgroundColor: editor?.isActive("heading", {
                  level: heading.level,
                })
                  ? "secondary.main"
                  : "transparent",
                "&:hover": {
                  backgroundColor: editor?.isActive("heading", {
                    level: heading.level,
                  })
                    ? "secondary.dark"
                    : "action.hover",
                },
              }}
            >
              {heading.label}
            </IconButton>
          ))}

          {/* Bold / Italic / Underline */}
          {[
            {
              icon: <FormatBoldIcon />,
              command: () => editor?.chain().focus().toggleBold().run(),
              active: editor?.isActive("bold"),
            },
            {
              icon: <FormatItalicIcon />,
              command: () => editor?.chain().focus().toggleItalic().run(),
              active: editor?.isActive("italic"),
            },
            {
              icon: <FormatUnderlinedIcon />,
              command: () => editor?.chain().focus().toggleUnderline().run(),
              active: editor?.isActive("underline"),
            },
          ].map((button, index) => (
            <IconButton
              key={index}
              onClick={button.command}
              sx={{
                color: button.active ? "common.white" : "text.primary",
                backgroundColor: button.active
                  ? "secondary.main"
                  : "transparent",
                "&:hover": {
                  backgroundColor: button.active
                    ? "secondary.dark"
                    : "action.hover",
                },
              }}
            >
              {button.icon}
            </IconButton>
          ))}

          {/* List Buttons */}
          {[
            {
              icon: <FormatListBulletedIcon />,
              command: () => editor?.chain().focus().toggleBulletList().run(),
              active: editor?.isActive("bulletList"),
            },
            {
              icon: <FormatListNumberedIcon />,
              command: () => editor?.chain().focus().toggleOrderedList().run(),
              active: editor?.isActive("orderedList"),
            },
          ].map((button, index) => (
            <IconButton
              key={index}
              onClick={button.command}
              sx={{
                color: button.active ? "common.white" : "text.primary",
                backgroundColor: button.active
                  ? "secondary.main"
                  : "transparent",
                "&:hover": {
                  backgroundColor: button.active
                    ? "secondary.dark"
                    : "action.hover",
                },
              }}
            >
              {button.icon}
            </IconButton>
          ))}

          {/* Alignments */}
          {alignments.map((alignment) => (
            <IconButton
              key={alignment.value}
              onClick={alignment.command}
              sx={{
                color: editor?.isActive({ textAlign: alignment.value })
                  ? "common.white"
                  : "text.primary",
                backgroundColor: editor?.isActive({
                  textAlign: alignment.value,
                })
                  ? "secondary.main"
                  : "transparent",
                "&:hover": {
                  backgroundColor: editor?.isActive({
                    textAlign: alignment.value,
                  })
                    ? "secondary.dark"
                    : "action.hover",
                },
              }}
            >
              {alignment.icon}
            </IconButton>
          ))}
        </Box>

        {/* Row 2: Font Family & Font Size (stacked below on mobile) */}
        <Box display="flex" flexWrap="wrap" gap={1}>
          <FormControl size="small" sx={{ minWidth: 120 }} color="secondary">
            <InputLabel
              sx={{
                color: "secondary.main",
              }}
              id="font-family-label"
            >
              Font
            </InputLabel>
            <Select
              color="secondary"
              labelId="font-family-label"
              value={
                editor?.getAttributes("textStyle").fontFamily || "Sans Serif"
              }
              onChange={(e) =>
                editor?.chain().focus().setFontFamily(e.target.value).run()
              }
              label="Font"
            >
              {fontFamilies.map((font) => (
                <MenuItem key={font.value} value={font.value}>
                  {font.label}
                </MenuItem>
              ))}
            </Select>
          </FormControl>

          <FormControl size="small" sx={{ minWidth: 120 }} color="secondary">
            <InputLabel
              color="secondary"
              sx={{
                color: "secondary.main",
              }}
              id="font-size-label"
            >
              Size
            </InputLabel>
            <Select
              color="secondary"
              labelId="font-size-label"
              value={editor?.getAttributes("fontSize").fontSize || "14px"}
              onChange={(e) =>
                editor?.chain().focus().setFontSize(e.target.value).run()
              }
              label="Size"
            >
              {fontSizes.map((size) => (
                <MenuItem key={size.value} value={size.value}>
                  {size.label}
                </MenuItem>
              ))}
            </Select>
          </FormControl>
        </Box>
      </Box>
    </Box>
  );
};

// Main Component
const TermsForm: React.FC = () => {
  const [content, setContent] = useState("");
  const [lastSavedContent, setLastSavedContent] = useState("");
  const [error, setError] = useState("");
  const [isFetching, setIsFetching] = useState(true);
  const {
    loading,
    addLoading,
    htmlContent,
    fetchTermsContent,
    postTermsContent,
  } = useTerm();

  // Default text to show when htmlContent is null or empty
  const defaultText = "<p>Start typing your content here...</p>";

  const editor = useEditor({
    extensions: [
      StarterKit,
      Underline,
      TextStyle,
      TextAlign.configure({
        types: ["heading", "paragraph", "listItem"],
        defaultAlignment: "left",
      }),
      FontFamily.configure({ types: ["textStyle"] }),
      FontSize,
    ],
    content: isFetching ? "" : htmlContent || defaultText,
    editable: !loading,
    onUpdate: ({ editor }) => {
      const updatedHtmlContent = editor.getHTML();
      setContent(updatedHtmlContent);
      setError("");
    },
  });

  useEffect(() => {
    const fetchData = async () => {
      setIsFetching(true);
      try {
        await fetchTermsContent();
      } catch (error: any) {
        showErrorMessage(error);
      } finally {
        setIsFetching(false);
      }
    };

    fetchData();
  }, []);

  useEffect(() => {
    if (editor && !isFetching) {
      editor.commands.setContent(htmlContent || defaultText);
    }
  }, [editor, htmlContent]);

  const handleReset = () => {
    if (editor) {
      // Use lastSavedContent if available, otherwise fall back to htmlContent
      const contentToReset = lastSavedContent || htmlContent || defaultText;
      editor.commands.setContent(contentToReset);
      setContent(contentToReset);
      setError("");
    }
  };

  const handleSubmit = async () => {
    const isEmpty =
      !content ||
      content.trim() === "<p></p>" ||
      content.trim() === "<p><br></p>" ||
      editor?.isEmpty;

    if (isEmpty) {
      setError("Content is required");
      editor?.commands.focus();
      return;
    }

    setError("");
    await postTermsContent(content);
    setLastSavedContent(content);
  };

  return (
    <Box>
      <Typography variant="h5" fontWeight="bold" pb={3}>
        Terms & Conditions
      </Typography>
      <Box
        sx={{
          backgroundColor: "action.hover",
          padding: { xs: 0, md: 4 },
          borderRadius: 2,
        }}
      >
        <Box
          sx={{
            width: "100%",
            margin: "auto",
            backgroundColor: "background.paper",
            boxShadow: 1,
            borderRadius: 2,
          }}
        >
          <Toolbar editor={editor} />
          <Box
            sx={{
              border: "1px solid",
              borderColor: "divider",
              padding: 2,
              borderRadius: 1,
              height: "400px",
              //maxHeight: { sm: "450px", md: "500px" },
              overflow: "auto",
              backgroundColor: "white",
              position: "relative",
              "& .ProseMirror:focus": {
                outline: "none",
                border: "none",
                boxShadow: "none",
              },
            }}
          >
            {isFetching && (
              <Box
                sx={{
                  position: "absolute",
                  top: 0,
                  left: 0,
                  right: 0,
                  bottom: 0,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  backgroundColor: "rgba(255, 255, 255, 0.8)",
                  zIndex: 1,
                }}
              >
                <CircularProgress color="secondary" />
              </Box>
            )}
            <EditorContent editor={editor} className="prosemirror-editor" />
          </Box>
          {error && (
            <Typography color="error" mt={2} sx={{ textAlign: "center" }}>
              {error}
            </Typography>
          )}
        </Box>
        <Box
          sx={{
            display: "flex",
            justifyContent: "center",
            marginTop: 3,
            gap: 2,
          }}
        >
          <Button
            variant="contained"
            color="secondary"
            sx={{ borderRadius: 2, px: 4 }}
            onClick={handleSubmit}
            disabled={addLoading}
          >
            {addLoading ? "Uploading..." : "Upload"}
          </Button>
          <Button
            variant="contained"
            sx={{
              borderRadius: 2,
              px: 4,
              backgroundColor: "#B0AEB8",
              color: "#FFFFFF",
              "&:hover": { backgroundColor: "#A5A5A5" },
            }}
            onClick={handleReset}
          >
            Reset
          </Button>
        </Box>
      </Box>
    </Box>
  );
};

export default TermsForm;
