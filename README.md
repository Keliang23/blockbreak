# 拆楼现场 · Blockbreak

[开始拆楼 · Play in your browser](https://keliang23.github.io/blockbreak/)

## 开发计划

### 1. 拆除速度与分数

拆得越快，同样多的拆除量就能拿到越高的分数。连续快速拆除时，分数数字逐渐放大，颜色也随之变得更鲜艳。节奏慢下来后，数字恢复平时的大小和颜色，让玩家一眼就能看出自己刚才拆得有多快。**分数 UI 的位置待定。**

### 2. 破坏手段与特效

先做火箭弹齐射的原型。玩家点击建筑后，三发拖着尾焰的火箭弹从屏幕外飞入，接连命中点击处。第一发炸开缺口，后两发将附近碎块炸飞。

后续考虑加入覆盖一片区域的火炮齐射，以及沿一条路线接连引爆的空袭。单次攻击可以尝试建筑切割，在切开的瞬间加入参考《咒术回战》“黑闪”的闪光效果。玩家达到一定分数后，还可以解锁核爆，用强光和向外扩散的冲击波表现大范围坍塌。

### 3. 碎块性能优化

选一栋会在坍塌时产生大量碎块的建筑，记录碎块生成、碰撞、渲染和回收各自消耗的时间。根据测到的瓶颈评估成熟方案，例如保留大块结构的翻滚和碰撞，用短时粒子表现细小碎屑，或让已经落稳的碎块进入物理休眠。用同一栋建筑重复测试火箭弹齐射，对比优化前后的帧时间，并确认爆炸时仍能看清大块结构飞散的轨迹。

## Development roadmap

### 1. Demolition speed and scoring

Award more points for the same amount of demolition when the player works faster. During a fast streak, the score digits grow larger and more colorful. As the pace slows, the digits return to their usual size and color, giving the player immediate feedback on their demolition speed. **Score UI placement is TBD.**

### 2. Attacks and destruction effects

Prototype the rocket salvo first. When the player clicks a building, three rockets fly in from off-screen with flames trailing behind them and hit the selected spot in quick succession. The first blast opens a gap, and the next two send nearby chunks flying.

Other ideas include an artillery barrage that covers an area and an airstrike that sets off a line of explosions. A single strike could slice through a building, with a flash inspired by Black Flash from *Jujutsu Kaisen* at the moment the cut appears. Reaching a score threshold could unlock a nuclear blast, with a bright flash and an expanding shock wave sweeping across the collapsing structures.

### 3. Debris performance

Choose a building that produces plenty of debris as it collapses. Measure the time spent spawning, simulating collisions, rendering, and removing the pieces. Use those measurements to evaluate established techniques, such as keeping full physics for large tumbling chunks, using short-lived particles for small fragments, or letting settled pieces sleep. Repeat the rocket salvo on the same building to compare frame times before and after each change and check that players can still follow the large chunks as they fly.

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
