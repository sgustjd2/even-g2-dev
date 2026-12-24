// 위치 시험 화면: 안경을 쓰고 어느 번호가 가장 편하게 읽히는지 고른다.
// 새 앱의 src/main.ts 에 넣어 QR로 띄운다. 두 번 누르면 종료.
import { waitForEvenAppBridge, TextContainerProperty, CreateStartUpPageContainer, OsEventTypeList } from '@evenrealities/even_hub_sdk'

const bridge = await waitForEvenAppBridge()
const WIDTH = 180
const HEIGHT = 62 // 두 줄
const spots = [
  [0, 0], [198, 0], [396, 0],
  [0, 113], [198, 113], [396, 113],
  [0, 226], [198, 226],
]

await bridge.createStartUpPageContainer(
  new CreateStartUpPageContainer({
    containerTotalNum: spots.length,
    textObject: spots.map(([x, y], i) => new TextContainerProperty({
      xPosition: x, yPosition: y, width: WIDTH, height: HEIGHT, paddingLength: 4,
      containerID: i + 1, containerName: `spot${i + 1}`,
      content: `${i + 1}번 가나다\n10:42 ▲ 3분`,
      isEventCapture: i === 0 ? 1 : 0,
    })),
  }),
)

bridge.onEvenHubEvent(event => {
  const type = event.sysEvent?.eventType ?? event.textEvent?.eventType
  if (type === OsEventTypeList.DOUBLE_CLICK_EVENT) bridge.shutDownPageContainer(1)
})
