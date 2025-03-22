import React from "react";
import {
  TableContainer,
  Paper,
  Table,
  TableHead,
  TableRow,
  TableCell,
  TableBody,
  CircularProgress,
} from "@mui/material";
import { ActionIconBtn } from "../../styles/customStyles";
import ModeEditOutlineOutlinedIcon from "@mui/icons-material/ModeEditOutlineOutlined";
import DeleteOutlineOutlinedIcon from "@mui/icons-material/DeleteOutlineOutlined";

interface Column<T> {
  header: string;
  accessor: keyof T;
  width?: string;
  align?: "left" | "center" | "right";
}

interface DynamicTableProps<T> {
  data?: T[];
  columns: Column<T>[];
  loading: boolean;
  onEdit: (item: T) => void;
  onDelete: (id: string) => void;
  noDataMessage: string;
  currentPage: number;
  itemsPerPage: number;
  isMobile: boolean;
  showDeleteAction: boolean;
  showCoor: boolean;
}

const DynamicTable = <T extends { id: string; qaCoordinator?: { fullname?: string } }>({
  data = [],
  columns,
  loading,
  onEdit,
  onDelete,
  noDataMessage,
  currentPage,
  itemsPerPage,
  isMobile,
  showDeleteAction,
  showCoor = false,
}: DynamicTableProps<T>) => {
  const slicedData = Array.isArray(data)
    ? data.slice((currentPage - 1) * itemsPerPage, currentPage * itemsPerPage)
    : [];

  return (
    <TableContainer
      component={Paper}
      sx={{ marginTop: 2, boxShadow: 1, borderRadius: 2 }}
    >
      <Table size="small">
        <TableHead sx={{ backgroundColor: "#f5f5f5" }}>
          <TableRow>
            <TableCell
              align="center"
              sx={{
                fontWeight: "bold",
                width: "50px",
                borderRight: "1px solid #ddd",
              }}
            >
              No.
            </TableCell>
            {columns.map((column, index) => (
              <TableCell
                key={index}
                align={column.align || "center"}
                sx={{
                  fontWeight: "bold",
                  width: column.width || "auto",
                  borderRight: "1px solid #ddd",
                }}
              >
                {column.header}
              </TableCell>
            ))}
            {showCoor && (
              <TableCell
                align="center"
                sx={{
                  fontWeight: "bold",
                  borderRight: "1px solid #ddd",
                  width: "150px",
                }}
              >
                Coordinator
              </TableCell>
            )}
            <TableCell
              align="center"
              sx={{
                fontWeight: "bold",
                borderRight: "1px solid #ddd",
                width: "120px",
              }}
            >
              Action
            </TableCell>
          </TableRow>
        </TableHead>
        <TableBody>
          {loading && (
            <TableRow>
              <TableCell colSpan={columns.length + 2} align="center">
                <CircularProgress sx={{ color: "#49454F" }} />
              </TableCell>
            </TableRow>
          )}
          {!loading && slicedData.length > 0 ? (
            slicedData.map((item, index) => {
              const rowNumber = (currentPage - 1) * itemsPerPage + index + 1;
              return (
                <TableRow key={item.id} sx={{ borderBottom: "1px solid #ddd" }}>
                  <TableCell
                    align="center"
                    sx={{
                      borderRight: "1px solid #ddd",
                      width: "50px",
                    }}
                  >
                    {rowNumber}
                  </TableCell>
                  {columns.map((column, colIndex) => (
                    <TableCell
                      key={colIndex}
                      align={column.align || "center"}
                      sx={{
                        borderRight: "1px solid #ddd",
                        width: column.width || "auto",
                      }}
                    >
                      {String(item[column.accessor])}
                    </TableCell>
                  ))}
                  {showCoor && ( 
                    <TableCell
                      align="center"
                      sx={{
                        borderRight: "1px solid #ddd",
                        width: "150px",
                      }}
                    >
                      {item.qaCoordinator?.fullname || "N/A"}
                    </TableCell>
                  )}
                  <TableCell
                    align="center"
                    sx={{
                      display: "flex",
                      justifyContent: "center",
                      gap: isMobile ? 1 : 2,
                    }}
                  >
                    <ActionIconBtn isEdit={true} onClick={() => onEdit(item)}>
                      <ModeEditOutlineOutlinedIcon />
                    </ActionIconBtn>
                    {showDeleteAction && (
                      <ActionIconBtn
                        isEdit={false}
                        onClick={() => onDelete(item.id)}
                      >
                        <DeleteOutlineOutlinedIcon />
                      </ActionIconBtn>
                    )}
                  </TableCell>
                </TableRow>
              );
            })
          ) : (
            !loading && (
              <TableRow>
                <TableCell
                  colSpan={columns.length + 2}
                  align="center"
                  sx={{ padding: "16px" }}
                >
                  {noDataMessage}
                </TableCell>
              </TableRow>
            )
          )}
        </TableBody>
      </Table>
    </TableContainer>
  );
};

export default DynamicTable;