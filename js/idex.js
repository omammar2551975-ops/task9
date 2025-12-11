let prodactimage = document.getElementById("formFileLg");
let Name = document.getElementById("Name");
let phoneNumber = document.getElementById("PhoneNumber");
let Emile = document.getElementById("inputEmail3");
let Address = document.getElementById("inputAddress");
let Select = document.getElementById("floatingSelect");
let DIS = document.getElementById("floatingTextarea2");
let searchInput = document.getElementById("searchInput");



let prodectlist = [];
let currentindex = 0;

if (localStorage.getItem("prodectcont")) {
  prodectlist = JSON.parse(localStorage.getItem("prodectcont"));

  dasplydata();
}

function addprodect() {



  let prodect = {
    formFileLg: prodactimage.files[0]? `images/${prodactimage.files[0].name}` : "images/bc74ecef859434936f59280e7d2dc977.jpg",
    Name: Name.value,
    PhoneNumber: phoneNumber.value,
    inputEmail3: Emile.value,
    inputAddress: Address.value,
    floatingSelect: Select.value,
    floatingTextarea2: DIS.value,
  };

  prodectlist.push(prodect);

  localStorage.setItem("prodectcont", JSON.stringify(prodectlist));

  dasplydata();

  console.log(prodect);

  clearprodect();
}



function clearprodect() {
  prodactimage.value = null;
  Name.value = null;
  phoneNumber.value = null;
  Emile.value = null;
  Address.value = null;
  Select.value = null;
  DIS.value = null;
}

function dasplydata() {
  let cartone = "";
  for (let i = 0; i < prodectlist.length; i++) {
    cartone += `
       <div class="col-lg-6 py-3">
                  <div class="card my-cardd">
                    <div class="d-flex">
                      <div class="imgcard">
                        <img  src="${prodectlist[i]. formFileLg}" //
                        class="card-img-top"  alt="${prodectlist[i].name}" 
                        />
                      </div>
                      <div>
                        <h3 class="card-text">${prodectlist[i].Name}</h3>
                        <p class="card-text">
                          <span class="Phoneico"
                            ><i class="fa-solid fa-phone"></i></span
                          >${prodectlist[i].PhoneNumber}
                        </p>
                      </div>
                    </div>
                    <div class="card-body">
                      <span class="card-title"></span>

                      <p class="card-text">
                        <span class="emailico"
                          ><i class="fa-solid fa-envelope"></i> </span
                        >${prodectlist[i].inputEmail3}
                      </p>
                      <p class="card-text">
                        <span class="adresico"
                          ><i class="fa-solid fa-location-dot"></i> </span
                        >${prodectlist[i].inputAddress}
                      </p>
                      <p class="card-text mycheckbox">
                        ${prodectlist[i].floatingSelect}
                      </p>
                      <p class="card-text mycheck d-none">
                        <span><i class="fa-solid fa-heart-pulse"></i></span
                        >Emergency
                      </p>

                      <div class="d-flex justify-content-between py-4">
                        <div>
                          <button type="button" class="btn btn-light my-bph">
                            <span><i class="fa-solid fa-phone"></i></span>
                          </button>

                          <button type="button" class="btn btn-light my-ben">
                            <span><i class="fa-solid fa-envelope"></i> </span>
                          </button>
                        </div>

                        <div class="d-flex justify-content-end align-items-end">
                          <button type="button" class="btn btn-light my-bts">
                            <span><i class="fa-regular fa-star"></i> </span>
                          </button>

                          <button type="button" class="btn btn-light my-bth">
                            <span><i class="fa-regular fa-heart"></i> </span>
                          </button>

                          <button
                            type="button"
                            onclick="setupdat(${i})"
                            class="btn btn-light my-btnn"
                          >
                            <span><i class="fa-solid fa-pen"></i> </span>
                          </button>
                          <button
                            type="button"
                            onclick="deletcard(${i})"
                            class="btn btn-light my-btn"
                          >
                            <span><i class="fa-solid fa-trash"></i> </span>
                          </button>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
     `;

    document.getElementById("datacard").innerHTML = cartone;
  }
}

function deletcard(index) {
  prodectlist.splice(index, 1);

  dasplydata();

  localStorage.setItem("prodectcont", JSON.stringify(prodectlist));
}


function searchData() {
    let term = searchInput.value;

     let cartone = "";

  for (let i = 0; i < prodectlist.length; i++) {
if(prodectlist[i].Name.toLowerCase().includes(term.toLowerCase())){
      cartone += `
     <div class="col-lg-3 py-3 ">
              <div class="card h-100" >
                <img
                  src="${prodectlist[i].formFileLg}"
                  class="card-img-top"
                  alt="${prodectlist[i].name}"
                />
                <div class="card-body">
                  <span class="card-title">Card ${i}</span>

                  <h3 class="card-text">${prodectlist[i].Name}</h3>
                  <p class="card-text">${prodectlist[i].PhoneNumber}</p>
                  <p class="card-text">${prodectlist[i].inputEmail3}</p>
                  <p class="card-text">${prodectlist[i].inputAddress}</p>
                  <p class="card-text">${prodectlist[i].floatingSelect}</p>
                  <p class="card-text">${prodectlist[i].floatingTextarea2}</p>
                 <button  type="button"  onclick="" class="btn btn-light  mb-3  " > updatcard </button>
                 <button  type="button"  onclick="deletcard(${i})" class="btn btn-light  mb-3" > deletcard </button>
                </div>
              </div>
            </div>
    `;

    document.getElementById("datacard").innerHTML = cartone;
  }
}
}

function setupdate(index){
  currentindex = index;
  Name.value = prodectlist[index].Name;
  phoneNumber.value = prodectlist[index].PhoneNumber;
  Emile.value = prodectlist[index].inputEmail3;
  Address.value = prodectlist[index].inputAddress;
  Select.value = prodectlist[index].floatingSelect;
  DIS.value = prodectlist[index].floatingTextarea2;

}
function updatcard(){
   let prodect = {
    formFileLg: prodactimage.files[0]? `images/${prodactimage.files[0].name}` : "images/bc74ecef859434936f59280e7d2dc977.jpg",
    Name: Name.value,
    PhoneNumber: phoneNumber.value,
    inputEmail3: Emile.value,
    inputAddress: Address.value,
    floatingSelect: Select.value,
    floatingTextarea2: DIS.value,
  };

  prodectlist.splice(currentindex, 1, prodect);
   localStorage.setItem("prodectcont", JSON.stringify(prodectlist));
  dasplydata();
 
}










