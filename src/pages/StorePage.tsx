import React, { useState, useEffect } from "react";
import {
  Typography,
  Container,
  TableContainer,
  Table,
  TableHead,
  TableRow,
  TableCell,
  TableBody,
  Button,
  TextField,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  IconButton,
} from "@mui/material";
import { DragDropContext, Droppable, Draggable } from "react-beautiful-dnd";
import { useDispatch, useSelector } from "react-redux";
import {
  addStore,
  deleteStore,
  updateStore,
  reorderStores,
  setStores,
} from "../store/storeSlice";
import { storeData } from "../data/storeData";
import DragHandleIcon from "@mui/icons-material/DragHandle";

const StorePage: React.FC = () => {
  const dispatch = useDispatch();
  const stores = useSelector(
    (state: { store: { stores: any[] } }) => state.store.stores
  );
  const [openDialog, setOpenDialog] = useState(false);
  const [currentStore, setCurrentStore] = useState({
    seqNo: 0,
    id: "",
    label: "",
    city: "",
    state: "",
  });

  // Load initial data
  useEffect(() => {
    dispatch(setStores(storeData));
  }, [dispatch]);

  const handleAddStore = () => {
    setCurrentStore({ seqNo: 0, id: "", label: "", city: "", state: "" });
    setOpenDialog(true);
  };

  const handleEditStore = (store) => {
    setCurrentStore(store);
    setOpenDialog(true);
  };

  const handleDeleteStore = (id) => {
    dispatch(deleteStore(id));
  };

  const handleSaveStore = () => {
    if (currentStore.id) {
      dispatch(updateStore(currentStore)); // Update existing store
    } else {
      const newStore = { ...currentStore, id: `ST${Date.now()}` }; // Generate unique ID
      dispatch(addStore(newStore)); // Add new store
    }
    setOpenDialog(false);
  };

  const handleDragEnd = (result) => {
    if (!result.destination) return;
    dispatch(
      reorderStores({
        startIndex: result.source.index,
        endIndex: result.destination.index,
      })
    );
  };

  return (
    <Container>
      <Button
        variant="contained"
        color="primary"
        onClick={handleAddStore}
        style={{ marginBottom: 16 }}
      >
        Add Store
      </Button>
      <DragDropContext onDragEnd={handleDragEnd}>
        <Droppable droppableId="stores">
          {(provided) => (
            <TableContainer
              ref={provided.innerRef}
              {...provided.droppableProps}
            >
              <Table stickyHeader>
                <TableHead>
                  <TableRow>
                    <TableCell>
                      <Typography variant="subtitle2"></Typography>
                    </TableCell>
                    <TableCell>
                      <Typography variant="subtitle2">S No.</Typography>
                    </TableCell>
                    <TableCell>
                      <Typography variant="subtitle2">Store</Typography>
                    </TableCell>
                    <TableCell>
                      <Typography variant="subtitle2">City</Typography>
                    </TableCell>
                    <TableCell>
                      <Typography variant="subtitle2">State</Typography>
                    </TableCell>
                    <TableCell>
                      <Typography variant="subtitle2">Actions</Typography>
                    </TableCell>
                  </TableRow>
                </TableHead>
                <TableBody>
                  {stores.map((store, index) => (
                    <Draggable
                      key={store.id}
                      draggableId={store.id}
                      index={index}
                    >
                      {(provided) => (
                        <TableRow
                          ref={provided.innerRef}
                          {...provided.draggableProps}
                        >
                          <TableCell {...provided.dragHandleProps}>
                            <IconButton>
                              <DragHandleIcon />
                            </IconButton>
                          </TableCell>
                          <TableCell>{store.seqNo}</TableCell>
                          <TableCell>{store.label}</TableCell>
                          <TableCell>{store.city}</TableCell>
                          <TableCell>{store.state}</TableCell>
                          <TableCell>
                            <Button
                              variant="outlined"
                              color="primary"
                              onClick={() => handleEditStore(store)}
                            >
                              Edit
                            </Button>
                            <Button
                              variant="outlined"
                              color="secondary"
                              onClick={() => handleDeleteStore(store.id)}
                            >
                              Delete
                            </Button>
                          </TableCell>
                        </TableRow>
                      )}
                    </Draggable>
                  ))}
                </TableBody>
              </Table>
              {provided.placeholder}
            </TableContainer>
          )}
        </Droppable>
      </DragDropContext>

      {/* Dialog for Add/Edit Store */}
      <Dialog open={openDialog} onClose={() => setOpenDialog(false)}>
        <DialogTitle>
          {currentStore.id ? "Edit Store" : "Add Store"}
        </DialogTitle>
        <DialogContent>
          <TextField
            label="Label"
            value={currentStore.label}
            onChange={(e) =>
              setCurrentStore({ ...currentStore, label: e.target.value })
            }
            fullWidth
            margin="normal"
          />
          <TextField
            label="City"
            value={currentStore.city}
            onChange={(e) =>
              setCurrentStore({ ...currentStore, city: e.target.value })
            }
            fullWidth
            margin="normal"
          />
          <TextField
            label="State"
            value={currentStore.state}
            onChange={(e) =>
              setCurrentStore({ ...currentStore, state: e.target.value })
            }
            fullWidth
            margin="normal"
          />
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setOpenDialog(false)}>Cancel</Button>
          <Button onClick={handleSaveStore} color="primary">
            Save
          </Button>
        </DialogActions>
      </Dialog>
    </Container>
  );
};

export default StorePage;
