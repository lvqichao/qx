import req from '@/utils/request'

/** 登录 POST /user/login */
export async function login(body?: any, options?: { [key: string]: any }) {
  return req('/user/login', {
    method: 'POST',
    data: (body || {}),
    ...(options || {}),
  })
}
/** 微信身份登录 POST /user/wxLogin */
export async function wxLogin(body?: any, options?: { [key: string]: any }) {
  return req('/user/wxLogin', {
    method: 'POST',
    data: (body || {}),
    ...(options || {}),
  })
}

/** 微信手机号验证码登录 POST /user/wxPhone */
export async function wxPhone(body?: any, options?: { [key: string]: any }) {
  return req('/user/wxPhone', {
    method: 'POST',
    data: (body || {}),
    ...(options || {}),
  })
}

/** 获取手机验证码 POST /user/getDxCode */
export async function getDxCode(body?: any, options?: { [key: string]: any }) {
  return req('/user/getDxCode', {
    method: 'POST',
    data: (body || {}),
    ...(options || {}),
  })
}
/** 忘记密码 POST /user/forget */
export async function forget(body?: any, options?: { [key: string]: any }) {
  return req('/user/forget', {
    method: 'POST',
    data: (body || {}),
    ...(options || {}),
  })
}
/** 未登录时更换手机号POST /user/changePhone */
export async function changePhone(body?: any, options?: { [key: string]: any }) {
  return req('/user/changePhone', {
    method: 'POST',
    data: (body || {}),
    ...(options || {}),
  })
}
/** 注册 POST /user/register */
export async function userRegister(body?: any, options?: { [key: string]: any }) {
  return req('/user/register', {
    method: 'POST',
    data: (body || {}),
    ...(options || {}),
  })
}
/** 用户注销 POST /user/delete */
export async function userDelete(body?: any, options?: { [key: string]: any }) {
  return req('/user/delete', {
    method: 'POST',
    data: (body || {}),
    ...(options || {}),
  })
}
/** 上传图片 POST /upimg */
// export async function upimg(body?: any, options?: { [key: string]: any }) {
//   return req('/upimg', {
//     method: 'POST',
//     data: (body || {}),
//     ...(options || {}),
//   })
// }
/** 用户编辑信息 POST /user/edit */
export async function userEdit(body?: any, options?: { [key: string]: any }) {
  return req('/user/edit', {
    method: 'POST',
    data: (body || {}),
    ...(options || {}),
  })
}
/** 用户认证 POST /user/auth */
export async function userAuth(body?: any, options?: { [key: string]: any }) {
  return req('/user/auth', {
    method: 'POST',
    data: (body || {}),
    ...(options || {}),
  })
}
 
 /** 收货地址列表 POST /address/list */
 export async function addressList(body?: any, options?: { [key: string]: any }) {
   return req('/address/list', {
     method: 'POST',
     data: (body || {}),
     ...(options || {}),
   })
 } 
 /** 新建收货地址 POST /address/add */
 export async function addAddress(body?: any, options?: { [key: string]: any }) {
   return req('/address/add', {
     method: 'POST',
     data: (body || {}),
     ...(options || {}),
   })
 }
 /** 编辑收货地址 POST /address/edit */
 export async function editAddress(body?: any, options?: { [key: string]: any }) {
   return req('/address/edit', {
     method: 'POST',
     data: (body || {}),
     ...(options || {}),
   })
 }
 /** 设置默认收货地址 POST /address/default */
 export async function defaultAddress(body?: any, options?: { [key: string]: any }) {
   return req('/address/default', {
     method: 'POST',
     data: (body || {}),
     ...(options || {}),
   })
 }
 /** 删除收货地址 POST /address/delete */
 export async function deleteAddress(body?: any, options?: { [key: string]: any }) {
   return req('/address/delete', {
     method: 'POST',
     data: (body || {}),
     ...(options || {}),
   })
 }
 
 /** 车辆列表 POST /cycle/list */
 export async function getCycleList(body?: any, options?: { [key: string]: any }) {
   return req('/cycle/list', {
     method: 'POST',
     data: (body || {}),
     ...(options || {}),
   })
 }
 /** 新增车辆 POST /cycle/add */
 export async function addCycle(body?: any, options?: { [key: string]: any }) {
   return req('/cycle/add', {
     method: 'POST',
     data: (body || {}),
     ...(options || {}),
   })
 }
 /** 车辆详情 POST /cycle/info */
 export async function infoCycle(body?: any, options?: { [key: string]: any }) {
   return req('/cycle/info', {
     method: 'POST',
     data: (body || {}),
     ...(options || {}),
   })
 }
 /** 车辆详情 POST /cycle/edit */
 export async function editCycle(body?: any, options?: { [key: string]: any }) {
   return req('/cycle/edit', {
     method: 'POST',
     data: (body || {}),
     ...(options || {}),
   })
 }
 /** 删除车辆 POST /cycle/delete */
 export async function deleteCycle(body?: any, options?: { [key: string]: any }) {
   return req('/cycle/delete', {
     method: 'POST',
     data: (body || {}),
     ...(options || {}),
   })
 }
 
 
 /** 租车列表 GET /let/shoplist */
 export async function shoplist(body?: any, options?: { [key: string]: any }) {
   return req('/let/shoplist', {
     method: 'GET',
     data: (body || {}),
     ...(options || {}),
   })
 }
 /** 发布租车信息 POST /let/create */
 export async function createChe(body?: any, options?: { [key: string]: any }) {
   return req('/let/create', {
     method: 'POST',
     data: (body || {}),
     ...(options || {}),
   })
 }
 /** token登录 POST /user/tokenLogin */
 export async function tokenLogin(body?: any, options?: { [key: string]: any }) {
   return req('/user/tokenLogin', {
     method: 'POST',
     data: (body || {}),
     ...(options || {}),
   })
 }
 /** 获取用户详情 POST /user/info */
 export async function getuserInfo(body?: any, options?: { [key: string]: any }) {
   return req('/user/info', {
     method: 'POST',
     data: (body || {}),
     ...(options || {}),
   })
 }
 







