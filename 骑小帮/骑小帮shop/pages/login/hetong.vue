<template>
	<view class="container">
		<view class="con-top">
			<image :src="`${baseimg}/logo.png`" mode=""></image>
			<view class="con-title">骑小帮商家入驻合作协议</view>
		</view>
		<view class="jiafang">
			<text>甲方:</text>
			<up-input
			   type="text"
			   v-model="jiafang"
			   disabled
			   disabledColor="#fff"
			   border="bottom"
			  ></up-input>
		</view>
		<view class="jiafang">
			<text>乙方:</text>
			<up-input
			   type="text"
			   v-model="yifang"
			   border="bottom"
			  ></up-input>
		</view>
		<view class="cont">为了更好地服务商户，保障消费者权益，甲乙双方本着平等合作、互惠互利的原则，根据相关法律法规，在不违反市场竞争的前提下，乙方必须遵循甲方的运营管理规范，经友好协商，甲乙双方签订如下入驻协议。</view>
		<view class="content">
			<view class="title-one">一、合作内容 </view>
			<view class="cont">1. 乙方在甲方APP平台发布骑小帮民用出行服务平台基本信息，甲方提供APP平台供乙方发布以及使用信息。</view>
			<view class="cont">2. 本协议自乙方在甲方平台上线之日起生效。</view>
			
			<view class="title-one">二、甲方权利与义务 </view>
			<view class="cont">1. 甲方为乙方提供APP平台的网络宣传服务。</view>
			<view class="cont">2. 甲方为乙方提供在消费者群体中的相关宣传和推广，提高乙方的知名度。</view>
			<view class="cont">3. 如乙方提供的产品 或维修 售后出现任何安全事故，甲方有权随时通知下架或终止本合同，并暂停乙方的平台上线经营  直至整顿完毕恢复运营。</view>
			<view class="cont">4.甲方有权随时终止本合同，并将乙方的下线经营，因安全事故造成的损失，甲方不承担任何责任。</view>
			<view class="cont">5. 乙方一旦注册成功，成为本平台的合法用户，将得到一个密码和用户名。你可以在任何时候按照指示更改你的密码。你将对你的用户名和密码的安全负全责。此外，每个用户对其用户名下发生的所有活动和事件负全责。如果您发现任何非法使用您的帐户或任何安全漏洞，请立即通知我们。</view>
			<view class="cont">6. 甲方不对用户发布的信息的删除或存储失败负责。甲方有权判断用户的行为是否符合甲方服务条款的要求和精神，如果用户违反了服务条款的规定，甲方有权中断对其提供的网络服务。</view>
			<view class="cont">7. 如因不可抗力或其他甲方无法控制的原因导致甲方的销售系统崩溃或无法正常使用，甲方不承担无法完成网上交易或丢失相关资料、记录等的责任。但甲方将在合理的范围内协助处理善后事宜，并尽量保护客户的经济损失。</view>
			
			<view class="title-one">三、乙方权利与义务</view>
			<view class="cont">1. 乙方应保证按要求提供加盖公章的单位资质证书复印件，包括工商注册证明、税务登记证、证明；因乙方资质问题导致本协议无法正常履行的结果，由乙方负责。</view>
			<view class="cont">2.如甲方确因特殊原因需要进行变更或取消，甲方应至少提前5个工作日通知乙方，双方应分别对该页面进行讨论，做出相应调整后方可进行变更经双方相应调整后方可进行更改。</view>
			<view class="cont">3. 乙方有义务提供合作期间在甲方APP团购平台上进行营销活动和品牌形象展示所需的所有文字、图片、视频等资料，由甲方制作，乙方保证对乙方提供的这些资料拥有完全的权利，并有乙方负责向甲方提供用于本协议的发票。</view>
			<view class="cont">4. 乙方的用户要求提供维修发票的，应负责提供发票。</view>
			<view class="cont">5. 甲方系统通知乙方下单后，如乙方因无法满足原因无法提供维修服务等，乙方应立即电话通知。乙方应立即电话通知下单的消费者和甲方，并作出合理的安抚和处理。</view>
			<view class="cont">6. 甲方接到撤单申请后，应通知乙方取消相应的维修订单。</view>

			<view class="title-one">四、合作约定 </view>
			<view class="cont">1. 乙方未经对甲方授权，不得使用甲方的名称、标识、销售和宣传资料、广告、报纸、杂志、传单等。因这种使用而产生的任何不良后果和损失，均由违约乙方全部承担。</view>
			<view class="cont">2. 任何一方违反本协议规定的义务，将导致另一方的损失，包括但不限于投诉、举报、诉讼或处罚、赔偿等；违约方在收到甲方要求纠正其违法行为的书面通知之日起，应立即停止使用服务，停止其违约行为，并在10天内向违约方赔偿因此而遭受的任何损失。</view>
			<view class="cont">3. 本协议的每一方都应对另一方的业务、经营、财务状况和其他机密信息严格保密，并不得以任何形式向任何第三方披露。如果任何一方未履行其保密义务，给对方造成任何损失，应承担赔偿责任，如果任何一方不履行其保密义务，给另一方造成损失，应承担赔偿责任。</view>
			<view class="cont inp">4. 乙方在使用甲方平台中，应保证每月成交
				<up-input
				   type="text"
				   v-model="num"
				    border="bottom"
				  ></up-input>
					<text>单以上（包含实体店铺+道路救援总和单量），否则甲方有权将乙方下线调整直至符合要求给予恢复上线。</text>
			</view>
			<view class="cont">5. 材料配件（甲方为乙方提供宣传所用的材料及配件，乙方需要支付相关的费用  包含  统一工服  广告牌位  等广宣效应的物资）。</view>
			<view class="cont">6. 甲方可提供推广、引流、促销等增值服务。如乙方需要定制，应支付相应费用，由乙方签字确认签订补充协议。</view>
			
			
			<view class="title-one">五、合作内容</view>
			<view class="cont">乙方通过甲方平台开设线上店铺，销售电动自行车、摩托车及相关配件，并提供道路救援服务。</view>
		
			<view class="title-one">六、合作范围与义务</view>
			<view class="cont">1. 平台：指“骑小帮”网站、APP及小程序等线上交易载体。</view>
			<view class="cont">2. 道路救援服务：包括但不限于车辆故障救援、紧急送油、更换轮胎等服务。 </view>
			<view class="cont">3.入驻条件 </view>
			<view class="cont-title">乙方须满足以下要求：</view>
			<view class="cont-con-one">1. 资质要求：</view>
			<view class="cont-con-con">- 提供营业执照、税务登记证、组织机构代码证（或三证合一证件）。</view>
			<view class="cont-con-con">- 电动自行车/摩托车销售需提供《产品合格证》《3C认证证书》《车辆一致性证书》。</view>
			<view class="cont-con-con">- 道路救援服务商需提供道路经营许可证、救援人员资质证明。  </view>
			<view class="cont-con-one">2. 商品合规性：</view>
			<view class="cont-con-con">- 所售车辆符合国家标准（如电动自行车符合GB 17761-2018），禁止销售改装车、超标车。              </view>
			<view class="cont">4. 入驻流程与保证金</view>
			<view class="cont">1. 乙方提交入驻申请及资质文件，甲方在5个工作日内审核。  </view>
			<view class="cont con-s">2.<view class="strong"> 首次保证金为人民币<text class="xiahua">0</text>元；次年需缴纳保证金最低不低于5000元，以此保证伤害到甲方权益以及客户端产生的经济纠纷，如有经济纠纷或者客户端纠纷的情况下要从缴纳的保证金里的3％-10％基于扣除！</view></view>
			
			<view class="title-one">七、 甲方权利义务  </view>
			<view class="cont">1. 提供店铺装修、商品上架、订单管理、支付结算等技术支持。 </view>
			<view class="cont">2. 对乙方商品及服务进行抽查， <view class="strong">违规行为包括但不限于：销售改装/超标车辆、虚假宣传、延迟服务响应、用户投诉率超过5%等。</view>发现违规行为有权下架商品整顿或终止合作。</view>
			
			
			<view class="title-one">八、 乙方权利义务 </view>
			<view class="cont">1. 保证商品质量及售后服务，严格按照国内产品质量三包法给予消费者的权益与保障。</view>
			<view class="cont strong">乙方需提供不低于《部分商品修理更换退货责任规定》的保修期，电动自行车保修期不得少于1年（电池12个月）。</view>
			<view class="cont">2. 道路救援服务须在接单后5分钟内响应，10-30分钟内到达现场（城区范围）<view class="strong">管制、自然灾害等不可抗力导致的延误，乙方需在接单后15分钟内通知用户及平台。</view></view>
			<view class="cont">3.乙方不得侵犯网络信息安全法，（例如：散播谣言，涉黄涉赌涉毒，虚假宣传，构造虚假信息和内容等行为），乙方若违背上述约定，甲方有权追究乙方违约责任并要其承担因此造成的经济损失。</view>
		
			<view class="title-one">九、 平台服务 </view>
			<view class="cont">1. 基础服务：店铺展示、流量扶持、订单管理。 </view>
			<view class="cont">2. 增值服务：广告推广、首页推荐（费用另行约定）。</view>
			
			<view class="title-one">十、 费用结算   </view>
			<view class="cont">1. 佣金：首次入驻平台一年内暂不收取任何费用，<view class="strong">第二年起按月度成交额的5%收取佣金， 直至合同终止(出现以上情况甲方可单方终止合作：乙方一年内被处罚3次以上；引发重大负面舆情；涉嫌刑事犯罪。</view> </view>
			<view class="cont">在合同终止后，双方应立即进行最后的结算。所有未完成的项目应尽快完成，确保双方的利益不受损害。结算过程中，任何争议或分歧应通过友好协商解决，必要时可寻求第三方调解或仲裁。</view>
			<view class="cont">合同终止并不意味着双方关系的完全结束。双方仍应保持良好的沟通，以便在未来的合作中重新建立信任。此外，合同终止后的保密义务依然有效，双方应继续遵守合同中关于保密的条款，防止商业机密泄露。</view>
			<view class="cont">最后，双方应签署一份终止协议，明确记录合同终止的原因、时间、结算情况以及双方的权利和义务。这份终止协议将作为双方合作结束的正式文件，具有法律效力。</view>
			<view class="cont">通过这样的处理，双方可以在合同终止后保持良好的合作关系，为未来的合作奠定基础。</view>
			<view class="cont">2. 保证金：用于纠纷赔付，合同终止后30日内无息退还（扣除违约款项后）。 </view>
			
			<view class="title-one">十一、 法律法规与合规管理  </view>
			<view class="cont">1. 乙方须遵守《道路交通安全法》《产品质量法》《电子商务法》等规定，禁止虚假宣传或销售非法车辆。</view>
			<view class="cont">2. 消费者投诉处理：乙方须在24小时内响应，72小时内解决。 </view>
			
			<view class="title-one">十二、数据与隐私  </view>
			<view class="cont strong">乙方须遵守《个人信息保护法》，未经用户同意不得向第三方泄露数据，违规者承担全部法律责任。</view>
			<view class="cont">第一条：违约处理 </view>
			<view class="cont">1. 乙方提供虚假资质或商品不达标的，如有客户端纠纷投诉的，乙方应全力配合客户端进行协商与沟通或者全额退款，甲方有权介入沟通，乙方如出售或更换假冒伪劣产品，甲方则会自动从乙方违约金里扣除3％－10％。 </view>
			<view class="cont">2. 甲方未按约定提供技术支持的，应减免相应服务费用。 </view>
			<view class="cont">第二条：合同生效 </view>
			<view class="cont">本合同一式两份，双方签字盖章后生效。 </view>
			
			<view class="title-one">十三、争议解决 </view>
			<view class="cont">本协议项下的争议，由双方友好协商解决，如不能达成一致，双方同意提交甲方所在地法院诉讼解决。</view>
			
			<view class="title-one">十四、重点法律依据 </view>
			<view class="cont strong">1.<view class="strong">《电子商务法》第27条：平台需核验商家资质并定期更新。</view></view>
			<view class="cont strong">2.<view class="strong">《消费者权益保护法》第24条：三包责任的最低标准。</view></view>
			<view class="cont strong">3.<view class="strong">《道路交通安全法实施条例》：道路救援服务商的车辆/人员需具备合法运营资格。</view></view>
			
			<view class="title-one">十五、协议生效及其他  </view>
			<view class="box">
				<view class="cont">1. 本协议经双方签字或盖章后生效。</view>
				<view class="cont">2. 本协议正本一式两份，甲、乙双方各执一份。</view>
				<view class="box-bottom">
					<view class="left">
						<view>甲方签字（盖章）：秦瑞 </view>
						<view>襄阳蚂蚁帮帮网络科技有限公司  </view>
						<view>联系方式：13972221380 </view>
						<view>地址：襄阳市襄州区国邦车世界 </view>
						<view class="days"><up-input
				   type="num"
				   v-model="year1"
				    border="bottom"
					disabled
					disabledColor="#fff"
				  ></up-input>年<up-input
				   type="num"
				   v-model="month1"
				    border="bottom"
					disabled
					disabledColor="#fff"
				  ></up-input>月<up-input
				   type="num"
				   v-model="day1"
				    border="bottom"
					disabled
					disabledColor="#fff"
				  ></up-input>日  </view>
					</view>
					<view class="right">
						<view>乙方签字（盖章）： </view>
						<view>身份证：</view>
						<view>联系方式：</view>
						<view>店铺地址：</view>
						<view class="days"><up-input
				   type="num"
				   v-model="year"
				    border="bottom"
				  ></up-input>年<up-input
				   type="num"
				   v-model="month"
				    border="bottom"
				  ></up-input>月<up-input
				   type="num"
				   v-model="day"
				    border="bottom"
				  ></up-input>日  </view>
					</view>
				</view>
			</view>
		</view>
	</view>
</template>

<script setup>
import {baseimg} from "../../config/config"
import {ref} from "vue"

const jiafang = ref("襄阳蚂蚁帮帮网络科技有限公司")
const yifang = ref("")
const num = ref("")
const today = new Date();
const year1 = today.getFullYear();
const month1 = String(today.getMonth() + 1).padStart(2, '0'); // 月份从0开始，需+1
const day1 = String(today.getDate()).padStart(2, '0');

const year = ref(null)
const month = ref(null)
const day = ref(null)
</script>

<style scoped>
@import url("../../static/hrtong.css");
.container{
	width: 100vw;
	padding: 32rpx 20rpx;
	box-sizing: border-box;
	font-size: 28rpx;
	color: #333;
}
.con-top{
	display: flex;
	align-items: center;
	font-size: 36rpx;
	font-weight: bold;
	justify-content: center;
	margin-bottom: 40rpx;
} 
.con-top image{
	width: 72rpx;
	height: 72rpx;
	margin-right: 20rpx;
}
.jiafang{
	width: calc(100vw - 20px);
	display: flex;
	align-items: center;
	justify-content: center;
	margin-bottom: 10rpx;
}
.cont{
	line-height: 53rpx;
	text-indent: 2rem;
	margin-bottom: 10rpx;
	display: flex;
	flex-wrap: wrap;
	align-items: center;
}
.cont text{
	text-indent: 0;
}
.title-one{
	font-size: 34rpx;
	font-weight: bold;
	margin: 18rpx 0;
	text-indent: 2rem;
}
.cont-title,.cont-con-one,.cont-con-con{
	font-size: 24rpx;
	line-height: 53rpx;
}
.cont-title,.cont-con-one{
	text-indent: 2rem;
}
.cont-con-con{
	text-indent: 2.5rem;
}
.con-s{
	display: block;
}
.strong{
	display: inline;
	font-weight: bold;
}
.cont.strong{
	display: block;
}
.cont .strong{
	display: inline;
}
.box-bottom{
	display: flex;
	flex-direction: column;
	margin-left: 60rpx;
	/* font-size: 24rpx; */
	margin-bottom: 100rpx;
	line-height: 53rpx;
	margin-top: 50rpx;
}
.box-bottom .left,.box-bottom .right{
	/* width: 50%; */
}
.box-bottom .right{
	margin-top: 50rpx;
	/* padding-left: 20rpx; */
}
.days{
	display: flex;
	align-items: center;
}






/* .update{
	margin-bottom: 30rpx;
}
.title-two{
	font-size: 26rpx;
	font-weight: bold;
	margin: 18rpx 0;
} */

</style>
