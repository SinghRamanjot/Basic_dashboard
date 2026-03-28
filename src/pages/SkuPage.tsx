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
} from "@mui/material";
import { useDispatch, useSelector } from "react-redux";
import { addSku, deleteSku, updateSku, setSkus } from "../store/skuSlice";
import skuData from "../data/skuData";

const SkuPage: React.FC = () => {
  const dispatch = useDispatch();
  const skus = useSelector((state: { sku: { skus: any[] } }) => state.sku.skus);
  const [openDialog, setOpenDialog] = useState(false);
  const [currentSku, setCurrentSku] = useState({
    ID: "",
    Label: "",
    Price: 0,
    Cost: 0,
  });

  // Load initial data
  useEffect(() => {
    dispatch(setSkus(skuData));
  }, [dispatch]);

  const handleAddSku = () => {
    setCurrentSku({ ID: "", Label: "", Price: 0, Cost: 0 });
    setOpenDialog(true);
  };

  const handleEditSku = (sku) => {
    setCurrentSku(sku);
    setOpenDialog(true);
  };

  const handleDeleteSku = (id) => {
    dispatch(deleteSku(id));
  };

  const handleSaveSku = () => {
    if (currentSku.ID) {
      dispatch(updateSku(currentSku)); // Update existing SKU
    } else {
      const newSku = { ...currentSku, ID: `SKU${Date.now()}` }; // Generate unique ID
      dispatch(addSku(newSku)); // Add new SKU
    }
    setOpenDialog(false);
  };

  return (
    <Container>
      <Button
        variant="contained"
        color="primary"
        onClick={handleAddSku}
        style={{ marginBottom: 16 }}
      >
        Add SKU
      </Button>
      <TableContainer>
        <Table stickyHeader>
          <TableHead>
            <TableRow>
              <TableCell>
                <Typography variant="subtitle2">S No.</Typography>
              </TableCell>
              <TableCell>
                <Typography variant="subtitle2">SKU</Typography>
              </TableCell>
              <TableCell>
                <Typography variant="subtitle2">Price</Typography>
              </TableCell>
              <TableCell>
                <Typography variant="subtitle2">Cost</Typography>
              </TableCell>
              <TableCell>
                <Typography variant="subtitle2">Actions</Typography>
              </TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {skus.map((sku, index) => (
              <TableRow key={sku.ID}>
                <TableCell>{index + 1}</TableCell>
                <TableCell>{sku.Label}</TableCell>
                <TableCell>{sku.Price}</TableCell>
                <TableCell>{sku.Cost}</TableCell>
                <TableCell>
                  <Button
                    variant="outlined"
                    color="primary"
                    onClick={() => handleEditSku(sku)}
                  >
                    Edit
                  </Button>
                  <Button
                    variant="outlined"
                    color="secondary"
                    onClick={() => handleDeleteSku(sku.ID)}
                  >
                    Delete
                  </Button>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </TableContainer>

      {/* Dialog for Add/Edit SKU */}
      <Dialog open={openDialog} onClose={() => setOpenDialog(false)}>
        <DialogTitle>{currentSku.ID ? "Edit SKU" : "Add SKU"}</DialogTitle>
        <DialogContent>
          <TextField
            label="Label"
            value={currentSku.Label}
            onChange={(e) =>
              setCurrentSku({ ...currentSku, Label: e.target.value })
            }
            fullWidth
            margin="normal"
          />
          <TextField
            label="Price"
            type="number"
            value={currentSku.Price}
            onChange={(e) =>
              setCurrentSku({
                ...currentSku,
                Price: parseFloat(e.target.value),
              })
            }
            fullWidth
            margin="normal"
          />
          <TextField
            label="Cost"
            type="number"
            value={currentSku.Cost}
            onChange={(e) =>
              setCurrentSku({ ...currentSku, Cost: parseFloat(e.target.value) })
            }
            fullWidth
            margin="normal"
          />
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setOpenDialog(false)}>Cancel</Button>
          <Button onClick={handleSaveSku} color="primary">
            Save
          </Button>
        </DialogActions>
      </Dialog>
    </Container>
  );
};

export default SkuPage;
