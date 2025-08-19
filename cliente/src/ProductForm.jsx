import React, { useState } from 'react';
import Swal from 'sweetalert2';

const ProductForm = ()=>{
    const[product,setProduct] = useState({
    productName:'',
    suplierId: '',
    unitPrice:'',
    package: '',
    isDiscontinued: false,
    })
    const handleChange = (e) => {
        const { name, value, type, checked } = e.target;
        setProduct((prevProduct) => ({
          ...prevProduct,
          [name]: type === 'checkbox' ? checked : value,
        }));
    };

    
}


