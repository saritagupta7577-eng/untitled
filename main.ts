let Size_ = 0
let Size = 10
builder.teleportTo(pos(0, 0, 0))
while (Size == 0) {
    builder.move(FORWARD, 1)
    builder.move(UP, 1)
    Size_ += 1
}
builder.tracePath(REDSTONE_BLOCK)
