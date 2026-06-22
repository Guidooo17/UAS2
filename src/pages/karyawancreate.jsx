import { value,Box, Button, Card, CardBody, CardHeader, CardRoot, CardTitle, Input, Text } from "@chakra-ui/react"
import { Link, useNavigate } from "react-router-dom";
import { useState } from "react";
import axios from "axios";
import { ClassNames } from "@emotion/react";


const KaryawanCreate = () => {
    const [namaKaryawan, getNamaKaryawan] = useState("");
    const [jabatanKaryawan, setJabatanKaryawan] = useState("");
    const [posisiKaryawan, setPosisiKaryawan] = useState("");
    const navigate = useNavigate("");

    const handleTambah = async () =>{
        const url = "http://localhost/inventarisweb/insertkaryawan.php";
        const body = {namaKaryawan: namaKaryawan, jabatanKaryawan:jabatanKaryawan, posisiKaryawan:posisiKaryawan};

        try{
            const response = await axios.post(url,body);
        if (response.data.STATUS === "BERHASIL"){
            navigate("/dashboard/Karyawan"); 
        }else{
            navigate("/dashboard/Karyawan/tambah")
        }
        } catch(error){
            console.log(error)
        };
    };

    return (
        <>
            <Box
                display = "flex"
                flexDirection = "column"
                width = "100dvw"
                height = "100dvh"
                justifyContet="center"
                alignItems="center"
            >
              <Card.Root width="50dvw" shadowColor="bg.emphasized" shadow="lg">
                <CardHeader>
                    <CardTitle>
                        <Text>Form Tambah Karyawan</Text>
                    </CardTitle>
                </CardHeader>
                <CardBody gapY="10px">
                    
                    <Input 
                        onChange={(e) => {
                            getNamaKaryawan(e.target.value);
                        }}
                        placeholder= "Nama Karyawan"
                        type = "text"
                        />

                    <select
                    value={jabatanKaryawan}
                        onChange={(e) => {
                            setJabatanKaryawan(e.target.value);
                        }}
                        ClassName="form-select">
                            <option value = "" disabled selected>Pilih Jabatan Karyawan</option>
                            <option value = "DIREKTUR">DIREKTUR</option>
                            <option value = "CEO">CEO</option>
                            <option value = "OPRASIONAL">OPRASIONAL</option>
                            <option value = "ADMIN">ADMIN</option>
                            <option value = "IT">IT</option>
                            <option value = "UMUM">UMUM</option>
                        </select>
    
                      <select
                    value={posisiKaryawan}
                        onChange={(e) => {
                            setPosisiKaryawan(e.target.value);
                        }}
                        ClassName="form-select">
                            <option value = "" disabled selected>Pilih Posisi Karyawan</option>
                            <option value = "GDG ARIES">GDG ARIES</option>
                            <option value = "GDG TAURUS">GDG TAURUS</option>
                            <option value = "GDG GEMINI">GDG GEMINI</option>
                            <option value = "GDG LEO">GDG LEO</option>
                            <option value = "GDG VIRGO">GDG VIRGO</option>
                            <option value = "GDG LIBRA">GDG LIBRA</option>
                            <option value = "GDG SCORPIO">GDG SCORPIO</option>
                            <option value = "GDG SAGITARIUS">GDG SAGITARIUS</option>
                            <option value = "GDG CAPRICRON">GDG CAPRICON</option>
                            <option value = "GDG AQUARIUS">GDG AQUARIUS</option>
                        </select>



                    <Button onClick={()=>{handleTambah()}} backgroundColor="teal" color="white" borderRadius="10px">
                          <Text>Tambah Karyawan</Text>
                    </Button>
                    <Button as={Link} to="/dashboard/Karyawan" variant="outline" borderRadius="10px">
                        <Text>Kembali</Text>
                    </Button>

                </CardBody>
              </Card.Root>
            </Box>
        </>
    );
};

export default KaryawanCreate;