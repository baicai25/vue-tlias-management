<script setup>
import { ref,onMounted } from 'vue'
import { queryAllApi,addApi,queryByIdApi,deleteByIdApi,updateApi } from '@/api/dept';
import { ElMessage, ElMessageBox  } from 'element-plus';


// 查询
const search = async () => {
    // const result = await axios.get('https://m1.apifoxmock.com/m1/7495628-7231146-6671972/dept')
    // if(result.data.code){//JS中隐式类型转换 0-false 其他数字-true; null,undefined,'',-false  其他都是true
    //   DeptData.value = result.data.data;
    // }https://m1.apifoxmock.com/m1/7495628-7231146-6671972/dept

      const result = await queryAllApi();
      if(result.code){
        DeptData.value = result.data;
      }
}

//钩子函数 
onMounted(()=>{
  search();
})

const DeptData =ref([])

//Dialog对话框组件
const dialogFormVisible = ref(false);
const dept = ref({name : ''});

const fromTitle = ref('');

//保存部门
const save =  async () => {
//表单校验
  if(!deptFormRef.value) return;
  deptFormRef.value.validate( async (valid) => {//valid表示是否通过校验,t通过,f未通过
    if(valid){//通过

      let result ;// const常量不能对其赋值,要改为变量let
      if(dept.value.id){//如果有id就是修改更新
        result = await updateApi(dept.value);
      }else{//没有就是新增
        result = await addApi(dept.value);
      }


  if(result.code){
    //提示新增成功信息
    ElMessage.success('新增部门成功');
    //关闭对话框
    dialogFormVisible.value = false;
    //查询
    search();
  }
  else{
    ElMessage.error(result.msg);
  }
    }
    else{//未通过
      ElMessage.error('表单校验不通过');
    }
  });


}
// 新增部门
const addDept = () =>{
    dept.value = {name : ''}; 
  dialogFormVisible.value = true;
  fromTitle.value = '新增部门';
  //重置效验的提示信息
    if (deptFormRef.value){
      deptFormRef.value.resetFields();
    }
    
}

//表单校验
const rules = ref({
  name: [
    { required: true, message: '部门名称必填', trigger: 'blur' },
    { min: 2, max: 10, message: '部门名称长度 2- 10', trigger: 'blur' },
  ]
})

const deptFormRef = ref();

//编辑
const edit = async (id) =>{ 
    fromTitle.value = '编辑部门';
  //重置效验的提示信息
    if (deptFormRef.value){
      deptFormRef.value.resetFields();
    }
  const result = await queryByIdApi(id);
  if(result.code){

    dialogFormVisible.value = true;
    dept.value = result.data;
  }
}

//删除 
const deById = async (id) =>{ 
  ElMessageBox.confirm('你确认删除该部门吗?','提示',
  {confirmButtonText: '确认',cancelButtonText: '取消',type: 'warning',}
    ).then( async() => {//确认
      const result = await deleteByIdApi(id);
      if(result.code){
        ElMessage.success('删除部门成功');
        search();
      }else{
        ElMessage.error(result.msg);
      }  
      }).catch(() => {//取消
        ElMessage.info('已取消删除');
      })
}


</script>


<template>
  <h1>部门管理</h1>
  <div class="container">
    <el-button type="primary" @click ="addDept">+新增部门</el-button>
  </div>

  <!-- 表格 -->
<div class="container">  <el-table :data="DeptData" border style="width: 100%">
    <el-table-column type="index" label="序号" width="80" align="center" />
    <el-table-column prop="name" label="部门名称" width="350" align="center"/>
    <el-table-column prop="updateTime" label="最后更新时间" width="450" align="center"/>
    <el-table-column label="操作"align="center">
      <template #default="scope">
        <el-button type="primary" size="small" @click="edit(scope.row.id)">编辑</el-button>
        <el-button type="danger" size="small" @click ="deById(scope.row.id)"><el-icon><Delete /></el-icon> 删除</el-button>
      </template>
    </el-table-column>
  </el-table>
  </div>

<!-- Dialog对话框组件 -->
  <el-dialog v-model="dialogFormVisible" :title="fromTitle" width="500">
    {{ dept }}
    <el-form :model="dept" :rules="rules" ref="deptFormRef">
      <el-form-item label="部门名称" label-width="80px" prop="name">
        <el-input v-model="dept.name"  />
      </el-form-item>
    </el-form>
    <template #footer>
      <div class="dialog-footer">
        <el-button @click="dialogFormVisible = false">取消</el-button>
        <el-button type="primary" @click="save">确定</el-button>
      </div>
    </template>
  </el-dialog>

</template>

<style scoped>
.container {
  margin: 10px 0px;
}
</style>
