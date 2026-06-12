var tasks_arr=[];
////////////////////////////تابع تخزين المعلومات ضمن المصفوفة/
function getTasksFormStorage(){
    let retrivedTask =JSON.parse(localStorage.getItem("tasks_arr"));
    tasks_arr=retrivedTask ??[];
}
getTasksFormStorage();
renderTasks();
///////////////////////تابع التخزين المحلي وجلب المعلومات المخزنة من المصفوفة//
function storeTasks(){
    localStorage.setItem("tasks_arr",JSON.stringify(tasks_arr));
}
////////////////////////////////تابع زر اضافة المهمة/////
  document.getElementById("submit-btn").addEventListener("click" , function(event){
    console.log("click");
    event.preventDefault();
    var now =new Date();
    var date= now.getDate() +"/" +(now.getMonth()+1) + "/" + now.getFullYear();
    var task_object={
         comp_name:document.getElementById("company_name").value,
         pack_owner: document.getElementById("pack_owner").value,
         pack_num: document.getElementById("pack_num").value,
         employee_name: document.getElementById("employee_name").value,
         isdone: true,
         date:date,
    };
      if(task_object.comp_name ==="" || task_object.pack_owner ==="" || task_object.pack_num ===""){
        alert("من فضلك أملأ بيانات الطرد الأساسية أولا");
        return;
    }
    tasks_arr.push(task_object);
    console.log("الحالية:" , tasks_arr);
    storeTasks();
    renderTasks();

    document.getElementById("company_name").value="";
    document.getElementById("pack_owner").value="";
    document.getElementById("pack_num").value="";
    document.getElementById("employee_name").value="";

});

//////////////////////////////تابع معلومات المهمة//////
function renderTasks(){
         var container= document.getElementById("cardTaskContainer");
    container.innerHTML="";

    for(var i=0 ;i<tasks_arr.length; i++){
        var task=tasks_arr[i];
        var newCardHTML=`
    <div class="task"
     ${task.isdone
                  ?`style="background-color: #b1d0db97; width: 70%; height: 120px; 
     border-radius: 12%; padding: 40px ; overflow: hidden;
     margin:15px auto;
     box-shadow:0 4px 12px rgba(56, 40, 160, 0.08);
     border-right:6px solid #e11d48;
     display:flex;
     flex-direction:column;
     justify-content:space-between;
     align-items:center;
     direction:rtl;
     font-family:sans-serif;
     " `
     :`style="background-color: #c2e8dbeb; width: 70%; height: 120px; 
     border-radius: 12%; padding: 40px ; overflow: hidden;
     margin:15px auto;
     box-shadow:0 4px 12px rgba(56, 40, 160, 0.08);
     border-right:6px solid #01804d;
     display:flex;
     flex-direction:column;
     justify-content:space-between;
     align-items:center;
     direction:rtl;
     font-family:sans-serif;
     "` }
    >
    <div class="card-info" style=" font-size:13px 
    ; display:flex; flex-direction:row; gap:10px;
     align-items:center; justify-content:space-between;
 ">
            <h3 class="pck-comp"> شركة الشحن : ${task.comp_name}</h3>
            <h4 class="pck-owner"> صاحب الطرد : ${task.pack_owner}</h4>
            <h5 class="pck-num"> رقم الطرد: ${task.pack_num}</h5>
            <h6 class="pck-date"><i class="fas fa-calender-alt"></i>تاريخ الاستلام: ${task.date}</h6>
            <h6 class="pck-emp"> المستلم: ${task.employee_name}</h6>
    </div>
    <div class="icons" style=" display:flex; gap:10px; align-items:center;">
           <button onclick="editTask(${i})"
            style=" width:40px ; height:40px; border-radius:20%; background-color:#0000;
              margin:0 30px ;color:#1f2937; font-size:15px; cursor:pointer;font-weight:bold;" >
             <spanclass="edit-btn"> <i class=" fas fa-pen-to-square"></i> تعديل</span>
           </button>
           <button onclick="deleteTask(${i}) "
            style=" width:40px ; height:40px; border-radius:20%; background-color:#0000;
            margin:0 10px ;color:#1f2937; font-size:15px; cursor:pointer;font-weight:bold;">
            <span class="delete-btn"> <i class="fas fa-trash"></i> حذف</span>
           </button>
            <span onclick="toggleStatus(${i})" 
            style=" width:100px ; height:40px; border-radius:20%;
            margin:0 10px ;color:#1f2937; font-size:15px; cursor:pointer;font-weight:bold;">
              ${task.isdone
                  ?`<i class="fa-solid fa-circle-xmark" style="color:red"></i> not done`
                  :`<i  style="color:green" class="fa-solid fa-circle-check" ></i> done ` }
             </span>
    </div>
    </div>
    `;
        container.insertAdjacentHTML("beforeend",newCardHTML);
}
}   

////////////////////////تابع حذف المهمة//////
function deleteTask(index){
    let task=tasks_arr[index];
    let isConfirmed =confirm (`يرجى تأكيد الحذف:" ${task.comp_name}`);
    if(isConfirmed){
        tasks_arr.splice(index ,1);
        storeTasks();
        renderTasks();
    }
}
 ///////////////////////////////تابع حالة المهمة/////////
function toggleStatus(index){
    tasks_arr[index].isdone=!tasks_arr[index].isdone;
    storeTasks();
    renderTasks();
}

//////////////////////////////////تابع تعديل المهمة////

function editTask(index){
    let task=tasks_arr[index];
    let newNameComp=prompt("تعديل شركة الشحن:",task.comp_name);
    let newPackOwner=prompt("تعديل صاحب الطلب:",task.pack_owner);
    let newPackNum=prompt("تعديل رقم الطرد:",task.pack_num);
    let newEmpName=prompt("تعديل اسم المستلم:",task.employee_name);

    if(newNameComp && newPackOwner && newPackNum && newEmpName){
        tasks_arr[index].comp_name=newNameComp;
        tasks_arr[index].pack_owner=newPackOwner;
        tasks_arr[index].pack_num=newPackNum;
        tasks_arr[index].employee_name=newEmpName;
    }
    storeTasks();
    renderTasks();
}