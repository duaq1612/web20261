require("dotenv").config();
const mongoose = require("mongoose");
const bcrypt = require("bcryptjs");
const Permission = require("./models/Permission");
const Role = require("./models/Role");
const User = require("./models/User");

const PERMISSIONS = [
  ["users:read", "Xem danh sách và chi tiết người dùng"],
  ["users:create", "Tạo người dùng"],
  ["users:update", "Sửa thông tin, khóa/mở khóa người dùng"],
  ["users:delete", "Xóa người dùng"],
  ["roles:read", "Xem vai trò và quyền của vai trò"],
  ["roles:create", "Tạo vai trò"],
  ["roles:update", "Sửa vai trò, thay bộ quyền của vai trò"],
  ["roles:delete", "Xóa vai trò"],
  ["roles:assign", "Gán / gỡ vai trò cho người dùng"],
  ["permissions:read", "Xem danh mục quyền"],
].map(([code, description]) => ({
  code,
  resource: code.split(":")[0],
  action: code.split(":")[1],
  description,
}));

const ROLES = [
  {
    code: "super-admin",
    name: "Quản trị viên tối cao",
    description: "Toàn quyền quản trị hệ thống",
    isSystem: true,
    permissions: PERMISSIONS.map((p) => p.code),
  },
  {
    code: "user-manager",
    name: "Quản lý người dùng",
    description: "Quản lý tài khoản người dùng và gán vai trò trong phạm vi quyền",
    isSystem: true,
    permissions: [
      "users:read",
      "users:create",
      "users:update",
      "roles:read",
      "roles:assign",
      "permissions:read",
    ],
  },
  {
    code: "auditor",
    name: "Kiểm toán viên",
    description: "Chỉ xem danh sách người dùng, vai trò và danh mục quyền",
    isSystem: true,
    permissions: ["users:read", "roles:read", "permissions:read"],
  },
  {
    code: "member",
    name: "Thành viên",
    description: "Người dùng thông thường, chỉ xem hồ sơ cá nhân",
    isSystem: true,
    permissions: [],
  },
  {
    code: "tro-giang",
    name: "Trợ giảng",
    description: "Vai trò tùy chỉnh: hỗ trợ xem danh sách người dùng và vai trò",
    isSystem: false,
    permissions: ["users:read", "roles:read"],
  },
];

// LƯU Ý: Cập nhật MSSV, email sinh viên thật và tên các thành viên nhóm BTL / bạn cùng lớp của bạn
const USERS = [
  {
    email: "quan.da235405@sis.hust.edu.vn",
    fullName: "Dương Anh Quân",
    phone: "+84912345678",
    password: "Admin@2026",
    roles: ["super-admin"],
  },
  // 4 tài khoản dành cho giảng viên kiểm tra trên bản online (Mục 1.2 báo cáo)
  {
    email: "gv.admin@sis.hust.edu.vn",
    fullName: "Giảng viên Admin",
    phone: "+84901000001",
    password: "GvAdmin@2026",
    roles: ["super-admin"],
  },
  {
    email: "gv.manager@sis.hust.edu.vn",
    fullName: "Giảng viên Manager",
    phone: "+84901000002",
    password: "GvManager@2026",
    roles: ["user-manager"],
  },
  {
    email: "gv.auditor@sis.hust.edu.vn",
    fullName: "Giảng viên Auditor",
    phone: "+84901000003",
    password: "GvAuditor@2026",
    roles: ["auditor"],
  },
  {
    email: "gv.member@sis.hust.edu.vn",
    fullName: "Giảng viên Member",
    phone: "+84901000004",
    password: "GvMember@2026",
    roles: ["member"],
  },
  // Thành viên nhóm BTL & bạn ngồi xung quanh (thay bằng thông tin thật của lớp bạn)
  {
    email: "thanhvien1@sis.hust.edu.vn",
    fullName: "Nguyễn Văn An",
    phone: "+84911111111",
    password: "User@2026",
    roles: ["user-manager"],
  },
  {
    email: "thanhvien2@sis.hust.edu.vn",
    fullName: "Trần Thị Bình",
    phone: "+84922222222",
    password: "User@2026",
    roles: ["auditor"],
  },
  {
    email: "thanhvien3@sis.hust.edu.vn",
    fullName: "Lê Minh Cường",
    phone: "+84933333333",
    password: "User@2026",
    roles: ["tro-giang"],
  },
  {
    email: "ban1@sis.hust.edu.vn",
    fullName: "Phạm Thu Dung",
    phone: "+84944444444",
    password: "User@2026",
    roles: ["member"],
  },
  {
    email: "ban2@sis.hust.edu.vn",
    fullName: "Hoàng Đức Em",
    phone: null,
    password: "User@2026",
    roles: ["member"],
  },
  {
    email: "ban3@sis.hust.edu.vn",
    fullName: "Vũ Hải Phong",
    phone: "+84955555555",
    password: "User@2026",
    roles: ["member"],
  },
];

async function runSeed() {
  await mongoose.connect(process.env.MONGODB_URI);
  await Promise.all([
    Permission.deleteMany({}),
    Role.deleteMany({}),
    User.deleteMany({}),
  ]);
  await Promise.all([Permission.init(), Role.init(), User.init()]);

  await Permission.insertMany(PERMISSIONS);
  const roles = await Role.insertMany(ROLES);
  const roleId = Object.fromEntries(roles.map((r) => [r.code, r._id]));

  for (const u of USERS) {
    await User.create({
      email: u.email,
      fullName: u.fullName,
      phone: u.phone ?? null,
      passwordHash: await bcrypt.hash(u.password, 10),
      roles: u.roles.map((code) => roleId[code]),
    });
  }

  console.log(
    `Đã tạo ${PERMISSIONS.length} quyền, ${roles.length} vai trò, ${USERS.length} người dùng.`
  );
  await mongoose.disconnect();
}

runSeed().catch((err) => {
  console.error("Seed error:", err);
  process.exit(1);
});
