import request from "../utils/request"; 

//查询全部部门数据 export类似于public,将其导出暴露出来,否则无法在其他地方导入
export const queryAllApi = () => request.get('/depts');


//新增
export const addApi = (dept) => request.post('/depts',dept);

//根据id查询回显
export const queryByIdApi = (id) => request.get(`/depts/${id}`);


//修改
export const updateApi = (dept) => request.put('/depts',dept);


//删除
export const deleteByIdApi = (id) => request.delete(`/depts?id=${id}`);
