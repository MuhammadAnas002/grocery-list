const userInp = document.querySelector("#userInp");
const dataList = document.querySelector(".listDiv ul");
const allBtns = document.querySelectorAll(".btnDiv button");

const addData = ()=>{
    let val = userInp.value;
    // console.log(val);
    let data = JSON.parse(localStorage.getItem('myGroList')) ?? [];
    let lastId = 0;

    if(data.length != 0){
        lastId = data[0].id;
        lastId++;
    }
    let newObj = {
        id : lastId,
        item : val,
        ifChecked : false
    };
    data.unshift(newObj);
    localStorage.setItem('myGroList',JSON.stringify(data));
    showData('all');
};

const showData = (filterData)=>{

    dataList.innerHTML = '';
    let data = JSON.parse(localStorage.getItem('myGroList')) ?? [];
    let totalItem = data.length;
    let checkeddata = data.filter(el => el.ifChecked == true);
    let uncheckeddata = data.filter(el => el.ifChecked == false);
    let totalChecked = checkeddata.length;
    
    if(filterData == 'Purchased'){
        data = checkeddata;
    }
    if(filterData == 'remaining'){
        data = uncheckeddata;
    }

    data.forEach((item)=> {
        let newLi = document.createElement('li');


        let checkBox = document.createElement('input');
        checkBox.type = "checkbox";
        checkBox.value = item.id;

        if(item.ifChecked == true){
            checkBox.checked = true;
        }
        checkBox.onclick = ()=>{
            let dataArr = JSON.parse(localStorage.getItem('myGroList')) ?? [];
            let checkId = checkBox.value;
            let foundData = dataArr.find((el)=> el.id == checkId);

            if(foundData.ifChecked == true){
                foundData.ifChecked = false;
            }else{
                foundData.ifChecked = true;
            }
            localStorage.setItem('myGroList',JSON.stringify(dataArr));
            showData('all');
        }
        newLi.appendChild(checkBox);


        let newItem = document.createElement('span');
        newItem.innerText = item.item;
        if(item.ifChecked == true){
            newItem.style.color = 'grey'
            newItem.style.textDecoration = 'line-through'
        }
        newLi.appendChild(newItem);


        let newBTN = document.createElement('button');
        newBTN.innerText = "Delete"
        newLi.appendChild(newBTN);
        newBTN.onclick = ()=>{
            let dataArrToDel = JSON.parse(localStorage.getItem('myGroList')) ?? [];
            dataArrToDel.forEach((element,index)=>{
                if(element.id == item.id){
                    dataArrToDel.splice(index,1);
                    localStorage.setItem('myGroList',JSON.stringify(dataArrToDel));
                    showData('all');
                }
            })
        }

        dataList.appendChild(newLi);

        allBtns[0].innerHTML = `Total Item ${totalItem}`
        allBtns[1].innerHTML = ` purchased Item ${totalChecked}`
        allBtns[2].innerHTML = `remaining Item ${totalItem - totalChecked}`
    });
};

showData('all');
const deletAllItem = ()=>{
    localStorage.clear("myGroList")
    showData('all');
}
const deletCheckedData = ()=>{
    let dataArr = JSON.parse(localStorage.getItem('myGroList')) ?? [];
    let uncheckeddata = dataArr.filter(el => el.ifChecked == false);
    localStorage.setItem('myGroList',JSON.stringify(uncheckeddata));
    showData('all');
}