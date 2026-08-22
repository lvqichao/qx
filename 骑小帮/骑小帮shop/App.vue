<script>
import { tokenLogin } from "./service/sys/user"
import { checkhasNew } from "./service/sys/service"
import { pollRequest } from './utils/polling.js'
import { clearLoginData } from './utils/auth'

const HAS_NEW_POLLING_INTERVAL = 120000;

export default {
  data() {
    return {
    }
  },
  globalData: {
      stopPolling: null,
      notificationAudio: null,
      pollingShopId: null,
      lastOrderNotifyKey: '',
      lastOrderNotifyTime: 0,
      lastEnsurePollingTime: 0,
      lastHasNewRequestTime: 0,
  },
  onLaunch: function() {
    console.log('App Launch')
    uni.hideLoading()
    this.trySilentLogin()
  },
  onShow: function() {
    console.log('App Show')
    uni.hideLoading()
    this.ensurePolling()
  },
  onHide: function() {
    console.log('App Hide')
  },
  methods: {
    async trySilentLogin() {
       const token = uni.getStorageSync('token')
       if (token) {
         try {
           await this.easylogin()
         } catch (e) {
           console.log('静默登录失败，清除过期token')
           this.stopPolling()
           clearLoginData()
         }
       }
    },
    async easylogin() {
      try {
        const loginRes = await new Promise((resolve, reject) => {
          uni.login({
            provider: 'weixin',
            success: resolve,
            fail: reject
          })
        })
        
        const token = uni.getStorageSync('token')
        const res = await tokenLogin({
          token: token,
          wx_code: loginRes.code,
          identity: 2
        })
        
        if (res.data.code == "200") {
          if (res.data.token) {
            uni.setStorageSync('token', res.data.token);
          }
          uni.setStorageSync('userInfo', JSON.stringify(res.data.date)); 
          this.initPolling(HAS_NEW_POLLING_INTERVAL);
        }
      } catch (err) {
        console.log('静默登录失败：', err)
        throw err
      }

    },
	/**
	 * 初始化轮询检查新订单
	 */
	ensurePolling() {
		const userInfoStr = uni.getStorageSync('userInfo');
		const token = uni.getStorageSync('token');
		if (!userInfoStr || !token) return;
		const now = Date.now();
		if (now - this.globalData.lastEnsurePollingTime < HAS_NEW_POLLING_INTERVAL) return;
		this.globalData.lastEnsurePollingTime = now;
		this.initPolling(HAS_NEW_POLLING_INTERVAL, true);
	},
	initPolling(time, forceCheck = false) {
			const userInfoStr = uni.getStorageSync('userInfo'); // 获取本地存储的用户信息
			const token = uni.getStorageSync('token');
			if (!userInfoStr || !token) {
			  console.warn("登录信息未初始化，跳过轮询启动");
			  return;
			}
	  
			const userInfo = JSON.parse(userInfoStr); // 解析用户信息
			if (!userInfo.id) {
			  console.warn("用户ID不存在，跳过轮询启动");
			  return;
			}

			if (this.globalData.stopPolling && this.globalData.pollingShopId === userInfo.id) {
			  if (forceCheck) {
				this.checkNewOrderOnce(userInfo.id);
			  }
			  return;
			}

			if (this.globalData.stopPolling) {
			  this.globalData.stopPolling();
			  this.globalData.stopPolling = null;
			}

			this.globalData.pollingShopId = userInfo.id;
	  
			// 定义轮询逻辑
			const checkNewOrder = async () => {
			  const now = Date.now();
			  if (now - this.globalData.lastHasNewRequestTime < HAS_NEW_POLLING_INTERVAL) return null;
			  this.globalData.lastHasNewRequestTime = now;
			  try {
				const response = await checkhasNew({ shopid: userInfo.id },{ hideLoad: true });
				return response.data;
			  } catch (error) {
				console.error("检查新订单失败:", error);
				return null;
			  }
			};
	  
			// 成功回调
			const handleSuccess = (data) => {
				this.handleNewOrderNotice(data);
			};
	  
			// 失败回调
			const handleError = (error) => {
			  console.error('轮询请求失败:', error);
			};
	  
			// 启动轮询
			this.globalData.stopPolling = pollRequest(checkNewOrder, time, handleSuccess, handleError);
			if (forceCheck) {
				this.checkNewOrderOnce(userInfo.id);
			}
	},
	async checkNewOrderOnce(shopid) {
		const now = Date.now();
		if (now - this.globalData.lastHasNewRequestTime < HAS_NEW_POLLING_INTERVAL) return;
		this.globalData.lastHasNewRequestTime = now;
		try {
			const response = await checkhasNew({ shopid },{ hideLoad: true });
			if (response.data && response.data.code == "200") {
				this.handleNewOrderNotice(response.data);
			}
		} catch (error) {
			console.error("前台补查新订单失败:", error);
		}
	},
	handleNewOrderNotice(data) {
		console.log(data);
		if (!data || !(data.data1 || data.data2 || data.data3)) return;

		const notifyKey = JSON.stringify({
			data1: data.data1 || '',
			data2: data.data2 || '',
			data3: data.data3 || ''
		});
		const now = Date.now();
		if (this.globalData.lastOrderNotifyKey === notifyKey && now - this.globalData.lastOrderNotifyTime < 5000) {
			return;
		}
		this.globalData.lastOrderNotifyKey = notifyKey;
		this.globalData.lastOrderNotifyTime = now;

		if(data.data1 || data.data2){
			console.log(data.data1,data.data2);
			this.playNotificationSoundjiuyuan();
			this.showOrderFallbackNotice('您有一笔新的救援订单');
		}else if(data.data3){
			console.log(data.data3);
			this.playNotificationSoundyuyue();
			this.showOrderFallbackNotice('您有一笔新的预约订单');
		}
	},
	showOrderFallbackNotice(title) {
		uni.vibrateLong({ fail: () => {} });
		uni.showModal({
			title: '订单提醒',
			content: title,
			showCancel: false,
			confirmText: '知道了'
		});
	},
	stopPolling() {
		if (this.globalData.stopPolling) {
			this.globalData.stopPolling();
			this.globalData.stopPolling = null;
		}
		this.globalData.pollingShopId = null;
	},
	playNotificationSound(src, title) {
		const playInnerAudio = () => {
			const audio = uni.createInnerAudioContext();
			audio.obeyMuteSwitch = false;
			audio.src = src;
			audio.onEnded(() => {
				audio.destroy();
				if (this.globalData.notificationAudio === audio) {
					this.globalData.notificationAudio = null;
				}
			});
			audio.onError((error) => {
				console.error('订单播报失败:', error);
				audio.destroy();
				if (this.globalData.notificationAudio === audio) {
					this.globalData.notificationAudio = null;
				}
			});
			this.globalData.notificationAudio = audio;
			audio.play();
		};

		try {
			const backgroundAudio = uni.getBackgroundAudioManager();
			backgroundAudio.title = title;
			backgroundAudio.singer = '骑小帮';
			backgroundAudio.epname = '订单提醒';
			backgroundAudio.onError((error) => {
				console.error('后台订单播报失败:', error);
				playInnerAudio();
			});
			backgroundAudio.src = src;
			backgroundAudio.play();
			this.globalData.notificationAudio = backgroundAudio;
			return;
		} catch (error) {
			console.warn('后台音频不可用，切换普通音频播报:', error);
		}

		playInnerAudio();
	},
	playNotificationSoundjiuyuan() {
		this.playNotificationSound('/static/video/help.mp4', '您有一笔新的救援订单');
	},
	playNotificationSoundyuyue() {
		this.playNotificationSound('/static/video/yuyue.mp4', '您有一笔新的预约订单');
	},
	
  }
}
</script>

<style lang="scss">
	/*每个页面公共css */
	/* 注意要写在第一行，同时给style标签加入lang="scss"属性 */
	@import "@/uni_modules/uview-plus/index.scss";
</style>