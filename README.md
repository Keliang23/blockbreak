# 拆楼现场 · Blockbreak

[开始拆楼 · Play in your browser](https://keliang23.github.io/blockbreak/)

## 开发计划

- **拆除计分**　拆得越快，得分越高。连续快速拆除时，分数数字会变大、变得更鲜艳。分数 UI 位置待定。
- **更多拆除方式**　考虑加入火箭弹齐射、空袭和建筑切割，以及高分解锁的核爆特效。
- **碎块性能优化**　为了让大规模坍塌更流畅，考虑复用碎块对象、用粒子表现细小碎屑，并让落稳的碎块进入物理休眠。

## Development roadmap

- **Scoring.** Faster demolition will earn more points. During a fast streak, the score digits will grow larger and more colorful. Score display placement is still TBD.
- **More ways to demolish.** Ideas include rocket salvos, airstrikes, a strike that slices through buildings, and a nuclear blast unlocked by a high score.
- **Debris performance.** To keep large collapses running smoothly, we're considering object pooling for debris, particle effects for small fragments, and physics sleep for pieces that have settled.

## v1.0

网页版加入了多重采样抗锯齿（MSAA），默认请求 2× 采样，让屋顶、窗框和栏杆的边缘更平滑。手机端的渲染像素比上限也从 1.25 提高到 2，高分屏上能看清更多建筑细节。

The web version now requests 2× multisample anti-aliasing (MSAA) to smooth rooflines, window frames, and railings. On phones, the render pixel ratio cap has increased from 1.25 to 2 for sharper detail on high-density screens.

## 中文玩法

点开一扇窗，再敲掉窗后的楼板，看看哪些构件会跟着落下来。每换一栋都有新花样，你可能遇到扭转的玻璃塔、厚重的粗野主义建筑，也可能遇到一艘飞船。

| 操作 | 电脑 | 手机 |
| --- | --- | --- |
| 拆除 | 鼠标左键点击 | 单指轻点 |
| 转动视角 | 按住鼠标右键左右拖动 | 单指拖动 |
| 缩放 | 滚动鼠标滚轮 | 双指捏合或张开 |

- **换一栋**　右边的箭头出现后，点它就能换到下一栋。想看剩下的半层楼怎么倒，也可以留下继续拆。
- **试试黑洞**　拆楼能攒经验。到 3 级后，在现场切换「敲击」和「黑洞」。敲击会打飞碎块，黑洞会吞掉点中位置附近的构件。「工坊」里能看到两种方式各自的等级和范围。
- **再拆一次**　遇到喜欢的建筑，打开「种子」复制代码，发给朋友。输入同一个种子，就能从完好状态再拆一次。

### 免责声明

《拆楼现场》是独立制作的娱乐游戏。建筑造型、材料表现和坍塌效果经过艺术处理，请勿用于现实中的建筑安全评估或拆除作业。游戏中出现的地标和虚构场景仅供游玩，与相关业主、机构或原作权利人没有合作或代言关系。

游戏进度保存在当前浏览器。清除本站数据会同时清除存档。字体和录音的使用许可见[素材声明](NOTICE.txt)。如有隐私或权利方面的问题，可[联系开发者](mailto:keliangzhu42@gmail.com)。

## How to play

Break a window, then knock out the floor behind it and see what comes down. Your next building might be a twisting glass tower, a hulking Brutalist block, or even a spaceship.

| Action | Desktop | Mobile |
| --- | --- | --- |
| Demolish | Left-click | Tap |
| Rotate the view | Hold the right mouse button and drag sideways | Drag with one finger |
| Zoom | Scroll the mouse wheel | Pinch or spread two fingers |

- **Move on when you like.** Once the arrow appears on the right, click it for the next building, or stay to see how the last few floors fall.
- **Try the black hole.** Demolition earns XP. At level 3, you can switch between **Strike** and **Black hole** in the Yard. A strike sends debris flying. The black hole swallows pieces near the spot you hit. The Workshop shows the rank and reach of each tool.
- **Take another shot.** Found a building you like? Open **Seed** and copy its code to share with a friend. Entering the same seed brings back the intact building.

### Disclaimer

Blockbreak is an independent game made for entertainment. Its buildings, materials, and collapses are stylized simulations. They should not be used to assess real buildings or plan demolition work. The landmarks and fictional settings appear for gameplay. Their owners, the organizations associated with them, and the original rights holders have no affiliation with the game and do not endorse it.

Progress is saved in this browser. Clearing site data erases the save. The [asset notices](NOTICE.txt) list the licenses for fonts and sound recordings. For privacy or rights questions, [contact the developer](mailto:keliangzhu42@gmail.com).
