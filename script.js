let shipments=[
{id:"101",name:"Laptop",location:"Pune",status:"In Transit"},
{id:"102",name:"Mobile",location:"Mumbai",status:"Delivered"}
];

function displayData(){
let table=document.getElementById("tableData");
table.innerHTML="";

shipments.forEach(p=>{
table.innerHTML+=`
<tr>
<td>${p.id}</td>
<td>${p.name}</td>
<td>${p.location}</td>
<td>${p.status}</td>
</tr>`;
});
}

function trackProduct(){
let id=document.getElementById("productId").value;
let result=document.getElementById("result");

let found=shipments.find(p=>p.id===id);

if(found){
result.innerHTML=
`Product: ${found.name} | Location: ${found.location} | Status: ${found.status}`;
}else{
result.innerHTML="Product Not Found";
}
}

function updateShipment(){
let id=document.getElementById("upid").value;
let location=document.getElementById("uplocation").value;
let status=document.getElementById("upstatus").value;

let found=shipments.find(p=>p.id===id);

if(found){
found.location=location;
found.status=status;
alert("Shipment Updated Successfully");
displayData();
}else{
alert("Product Not Found");
}
}

function addShipment(){
let newData={
id:document.getElementById("pid").value,
name:document.getElementById("pname").value,
location:document.getElementById("plocation").value,
status:document.getElementById("pstatus").value
};

shipments.push(newData);
displayData();
}

function printExcelLayout(){
window.print();
}

displayData();
