import { DataGrid } from "@mui/x-data-grid"
import { Button } from "@mui/material"
import { useState } from "react";
import axios from "axios";
function ProductContent({ rows, table, setRows }) {
    const [name, setName] = useState("")
    const [description, setDescription] = useState("")
    const [price, setPrice] = useState(0)
    const [image, setImage] = useState("")
    const [id, setId] = useState("")



    async function handleInsert() {

        const response = await axios.post("/admin/insert", { name: name, description: description, price: price, image: image, table: table }, {
            headers: {
                Authorization: `Bearer ` + localStorage.getItem("token")
            }
        })
        setRows(response.data)
    }

    async function handleDelete() {
        const response = await axios.post("/admin/delete", { name: name, table: table }, { headers: { Authorization: "Bearer " + localStorage.getItem("token") } })
        setRows(response.data)
    }
    async function handleUpdate() {

        const response = await axios.post("/admin/update", { id: id, name: name, description: description, price: price, image: image, table: table }, { headers: { Authorization: "Bearer " + localStorage.getItem("token") } })
        setRows(response.data)
    }
    async function handleClear() {
        setImage("")
        setName("")
        setPrice(0)
        setDescription("")
        setId("")
    }






    const columns = [
        { field: "id", headerName: "Id", flex: 1 },
        { field: "name", headerName: "Name", flex: 1 },
        { field: "description", headerName: "Description", flex: 1 },
        { field: "price", headerName: "Price", flex: 1 },
        { field: "image", headerName: "Image", flex: 1 }
    ]
    return (

        <div className="d-flex justify-content-center align-items-center h-100 w-100 flex-column">
            <h2 className="text-center my-2">{table}</h2>
            <div className="dataGridView bg-black text-danger my-2 w-100 h-100">
                <DataGrid columns={columns} rows={rows} onRowClick={(params) => {
                    setName(params.row.name);
                    setDescription(params.row.description);
                    setPrice(params.row.price);
                    setId(params.row.id)
                }} />
            </div>




            <div className="contentOptions my-2">
                <div>
                    <table>
                        <tbody>
                            <tr>
                                <td><label>Id:</label></td>
                                <td><input disabled value={id} onChange={(e) => setId(e.target.value)} className="productInputs" name="productId"></input></td>
                                <td><label>Name:</label></td>
                                <td><input value={name} onChange={(e) => setName(e.target.value)} className="productInputs" name="productName"></input></td>
                            </tr>
                            <tr>
                                <td><label>Description:</label></td>
                                <td><textarea value={description} onChange={(e) => setDescription(e.target.value)} name="productDescription" className="productContentDescription" rows={1} maxLength={255}></textarea></td>
                                <td><label>Price:</label></td>
                                <td><input value={price} onChange={(e) => setPrice(e.target.value)} className="productInputs" type="number" name="productPrice"></input></td>
                            </tr>
                            <tr>
                                <td><label>Image:</label></td>
                                <td><input value={image} onChange={(e) => setImage((e.target.value))} className="productInputs" type="file" name="productImage"></input></td>
                            </tr>
                        </tbody>
                    </table>
                

            </div>
            <div className="contentCrud d-flex justify-content-center my-3">
                <Button className="mx-2 productCrudButtons" variant="outlined" color="dark" onClick={handleInsert}>Insert</Button>
                <Button className="mx-2 productCrudButtons" variant="outlined" color="dark" onClick={handleUpdate}>Update</Button>
                <Button className="mx-2 productCrudButtons" variant="outlined" color="dark" onClick={handleDelete}>Delete</Button>
                <Button className="mx-2 productCrudButtons" variant="outlined" color="dark" onClick={handleClear}>Clear</Button>
            </div>
        </div>
        </div >
    );
}

export default ProductContent;