import { relations, sql } from "drizzle-orm";
import {
  boolean,
  timestamp,
  pgTable,
  text,
  primaryKey,
  integer,
  varchar,
  uniqueIndex,
  serial,
  json,
  jsonb,
} from "drizzle-orm/pg-core";
import type { AdapterAccountType } from "next-auth/adapters";

export const users = pgTable(
  "user",
  {
    id: text("id")
      .primaryKey()
      .$defaultFn(() => crypto.randomUUID()),
    name: text("name"),
    regNo: varchar("regNo", { length: 20 }).unique(),
    email: text("email").unique(),
    phone: varchar("phone", { length: 20 }).unique(),
    emailVerified: timestamp("emailVerified", { mode: "date" }),
    image: text("image"),
    password: text("password"),
    notificationIds: text("notificationIds")
      .array()
      .notNull()
      .default(sql`'{}'::text[]`),
    createdAt: timestamp("createdAt").defaultNow().notNull(),
    updatedAt: timestamp("updatedAt")
      .defaultNow()
      .notNull()
      .$onUpdateFn(() => new Date()),
  },
  ({ email, regNo, phone }) => {
    return {
      emailIndex: uniqueIndex("userEmailIndex").on(email),
      regNoIndex: uniqueIndex("userRegNoIndex").on(regNo),
      phone: uniqueIndex("userPhone").on(phone),
    };
  }
);

export const accounts = pgTable(
  "account",
  {
    userId: text("userId")
      .notNull()
      .references(() => users.id, { onDelete: "cascade" }),
    type: text("type").$type<AdapterAccountType>().notNull(),
    provider: text("provider").notNull(),
    providerAccountId: text("providerAccountId").notNull(),
    refresh_token: text("refresh_token"),
    access_token: text("access_token"),
    expires_at: integer("expires_at"),
    token_type: text("token_type"),
    scope: text("scope"),
    id_token: text("id_token"),
    session_state: text("session_state"),
  },
  (account) => [
    {
      compoundKey: primaryKey({
        columns: [account.provider, account.providerAccountId],
      }),
    },
  ]
);

export const sessions = pgTable("session", {
  sessionToken: text("sessionToken").primaryKey(),
  userId: text("userId")
    .notNull()
    .references(() => users.id, { onDelete: "cascade" }),
  expires: timestamp("expires", { mode: "date" }).notNull(),
});

export const verificationTokens = pgTable(
  "verificationToken",
  {
    identifier: text("identifier").notNull(),
    token: text("token").notNull(),
    expires: timestamp("expires", { mode: "date" }).notNull(),
  },
  (verificationToken) => [
    {
      compositePk: primaryKey({
        columns: [verificationToken.identifier, verificationToken.token],
      }),
    },
  ]
);

export const authenticators = pgTable(
  "authenticator",
  {
    credentialID: text("credentialID").notNull().unique(),
    userId: text("userId")
      .notNull()
      .references(() => users.id, { onDelete: "cascade" }),
    providerAccountId: text("providerAccountId").notNull(),
    credentialPublicKey: text("credentialPublicKey").notNull(),
    counter: integer("counter").notNull(),
    credentialDeviceType: text("credentialDeviceType").notNull(),
    credentialBackedUp: boolean("credentialBackedUp").notNull(),
    transports: text("transports"),
  },
  (authenticator) => [
    {
      compositePK: primaryKey({
        columns: [authenticator.userId, authenticator.credentialID],
      }),
    },
  ]
);

export const roles = pgTable("role", {
  name: text("name").notNull().unique().primaryKey(),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
  updatedAt: timestamp("updatedAt")
    .defaultNow()
    .notNull()
    .$onUpdateFn(() => new Date()),
});

export const userRoles = pgTable(
  "user_role",
  {
    userId: text("userId")
      .notNull()
      .references(() => users.id, {
        onDelete: "restrict",
        onUpdate: "cascade",
      }),
    roleId: text("roleId")
      .notNull()
      .references(() => roles.name, {
        onDelete: "cascade",
        onUpdate: "cascade",
      }),
  },
  ({ roleId, userId }) => ({
    compositePK: primaryKey({
      columns: [roleId, userId],
    }),
  })
);

export const colleges = pgTable("college", {
  id: text("id")
    .primaryKey()
    .$defaultFn(() => crypto.randomUUID()),
  name: text("name").notNull().unique(),
  code: varchar("code", { length: 10 }).notNull().unique(),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
  updatedAt: timestamp("updatedAt")
    .defaultNow()
    .notNull()
    .$onUpdateFn(() => new Date()),
});

export const departments = pgTable("department", {
  id: text("id")
    .primaryKey()
    .$defaultFn(() => crypto.randomUUID()),
  name: text("name").notNull(),
  code: varchar("code", { length: 10 }).notNull(),
  collegeId: text("collegeId")
    .notNull()
    .references(() => colleges.id, {
      onDelete: "restrict",
      onUpdate: "cascade",
    }),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
  updatedAt: timestamp("updatedAt")
    .defaultNow()
    .notNull()
    .$onUpdateFn(() => new Date()),
});

export const programmes = pgTable("programme", {
  id: text("id")
    .primaryKey()
    .$defaultFn(() => crypto.randomUUID()),
  name: text("name").notNull(),
  code: varchar("code", { length: 10 }).notNull(),
  years: integer("years").notNull(),
  departmentId: text("departmentId")
    .notNull()
    .references(() => departments.id, {
      onDelete: "restrict",
      onUpdate: "cascade",
    }),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
  updatedAt: timestamp("updatedAt")
    .defaultNow()
    .notNull()
    .$onUpdateFn(() => new Date()),
});

export const userProgrammes = pgTable(
  "user_program",
  {
    userId: text("userId")
      .notNull()
      .references(() => users.id, {
        onDelete: "cascade",
        onUpdate: "cascade",
      }),
    programmeId: text("programmeId")
      .notNull()
      .references(() => programmes.id, {
        onDelete: "restrict",
        onUpdate: "cascade",
      }),
    startYear: integer("startYear").notNull(),
    currentStudyYear: integer("currentStudyYear").notNull(),
  },
  ({ userId, programmeId }) => ({
    compositePK: primaryKey({
      columns: [userId, programmeId],
    }),
  })
);

export const categories = pgTable("category", {
  id: serial("id").primaryKey(),
  name: varchar("name", { length: 20 }).unique(),
  image: json("image").$type<{
    url: string;
    blur: string | null;
    width: number | null;
    height: number | null;
  }>(),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
  updatedAt: timestamp("updatedAt")
    .defaultNow()
    .notNull()
    .$onUpdateFn(() => new Date()),
});

export const posts = pgTable("post", {
  id: text("id")
    .primaryKey()
    .$defaultFn(() => crypto.randomUUID()),
  media: jsonb("media").$type<{
    [key: number]: {
      url: string;
      blur: string | null;
      width: number | null;
      height: number | null;
      duration: number | null;
    };
  }>(),
  type: varchar("type", { length: 20 })
    .notNull()
    .$type<
      "news" | "college" | "department" | "class" | "special" | "category"
    >(),
  title: text("title"),
  content: text("content"),
  availability: boolean("availability").notNull().default(true),
  userId: text("userId")
    .notNull()
    .references(() => users.id, {
      onDelete: "restrict",
      onUpdate: "cascade",
    }),
  likes: integer("likes").notNull().default(0),
  comments: integer("comments").notNull().default(0),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
  updatedAt: timestamp("updatedAt")
    .defaultNow()
    .notNull()
    .$onUpdateFn(() => new Date()),
});

export const comments = pgTable("comment", {
  id: text("id")
    .primaryKey()
    .$defaultFn(() => crypto.randomUUID()),
  content: text("content").notNull(),
  postId: text("postId")
    .notNull()
    .references(() => posts.id, {
      onDelete: "cascade",
      onUpdate: "cascade",
    }),
  userId: text("userId")
    .notNull()
    .references(() => users.id, {
      onDelete: "cascade",
      onUpdate: "cascade",
    }),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
  updatedAt: timestamp("updatedAt")
    .defaultNow()
    .notNull()
    .$onUpdateFn(() => new Date()),
});

export const postLikes = pgTable(
  "post_likes",
  {
    postId: text("postId")
      .notNull()
      .references(() => posts.id, {
        onDelete: "cascade",
        onUpdate: "cascade",
      }),
    userId: text("userId")
      .notNull()
      .references(() => users.id, {
        onDelete: "cascade",
        onUpdate: "cascade",
      }),
    createdAt: timestamp("createdAt").defaultNow().notNull(),
    updatedAt: timestamp("updatedAt")
      .defaultNow()
      .notNull()
      .$onUpdateFn(() => new Date()),
  },
  ({ postId, userId }) => ({
    compositePK: primaryKey({
      columns: [postId, userId],
    }),
  })
);

export const postCategories = pgTable(
  "post_category",
  {
    postId: text("postId")
      .notNull()
      .references(() => posts.id, {
        onDelete: "cascade",
        onUpdate: "cascade",
      }),
    categoryId: integer("categoryId")
      .notNull()
      .references(() => categories.id, {
        onDelete: "restrict",
        onUpdate: "cascade",
      }),
  },
  ({ postId, categoryId }) => ({
    compositePK: primaryKey({
      columns: [postId, categoryId],
    }),
  })
);

export const unitTypes = pgTable("unit_type", {
  id: serial("id").primaryKey(),
  name: varchar("name", { length: 255 }).notNull(),
  description: text("description"),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
  updatedAt: timestamp("updatedAt")
    .defaultNow()
    .notNull()
    .$onUpdateFn(() => new Date()),
});

export const units = pgTable("unit", {
  id: text("id")
    .primaryKey()
    .$defaultFn(() => crypto.randomUUID()),
  name: varchar("name", { length: 255 }).notNull(),
  description: text("description"),
  unitTypeId: integer("unitTypeId")
    .notNull()
    .references(() => unitTypes.id, {
      onDelete: "restrict",
      onUpdate: "cascade",
    }),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
  updatedAt: timestamp("updatedAt")
    .defaultNow()
    .notNull()
    .$onUpdateFn(() => new Date()),
});

export const unitLeaders = pgTable(
  "unit_leader",
  {
    userId: text("userId")
      .notNull()
      .references(() => users.id, {
        onDelete: "restrict",
        onUpdate: "cascade",
      }),
    unitId: text("unitId")
      .notNull()
      .references(() => units.id, {
        onDelete: "cascade",
        onUpdate: "cascade",
      }),
  },
  ({ userId, unitId }) => ({
    compositePK: primaryKey({
      columns: [userId, unitId],
    }),
  })
);

export const unitUsers = pgTable(
  "unit_user",
  {
    userId: text("userId")
      .notNull()
      .references(() => users.id, {
        onDelete: "restrict",
        onUpdate: "cascade",
      }),
    unitId: text("unitId")
      .notNull()
      .references(() => units.id, {
        onDelete: "cascade",
        onUpdate: "cascade",
      }),
  },
  ({ userId, unitId }) => ({
    compositePK: primaryKey({
      columns: [userId, unitId],
    }),
  })
);

export const postUnits = pgTable(
  "post_units",
  {
    postId: text("postId")
      .notNull()
      .references(() => posts.id, {
        onDelete: "cascade",
        onUpdate: "cascade",
      }),
    unitId: text("unitId")
      .notNull()
      .references(() => units.id, {
        onDelete: "restrict",
        onUpdate: "cascade",
      }),
  },
  ({ postId, unitId }) => ({
    compositePK: primaryKey({
      columns: [postId, unitId],
    }),
  })
);

export const postColleges = pgTable(
  "post_colleges",
  {
    postId: text("postId")
      .notNull()
      .references(() => posts.id, {
        onDelete: "cascade",
        onUpdate: "cascade",
      }),
    collegeId: text("collegeId")
      .notNull()
      .references(() => colleges.id, {
        onDelete: "restrict",
        onUpdate: "cascade",
      }),
  },
  ({ postId, collegeId }) => ({
    compositePK: primaryKey({
      columns: [postId, collegeId],
    }),
  })
);

export const postDepartments = pgTable(
  "post_departments",
  {
    postId: text("postId")
      .notNull()
      .references(() => posts.id, {
        onDelete: "cascade",
        onUpdate: "cascade",
      }),
    departmentId: text("departmentId")
      .notNull()
      .references(() => departments.id, {
        onDelete: "restrict",
        onUpdate: "cascade",
      }),
  },
  ({ postId, departmentId }) => ({
    compositePK: primaryKey({
      columns: [postId, departmentId],
    }),
  })
);

export const postProgrammes = pgTable(
  "post_programmes",
  {
    postId: text("postId")
      .notNull()
      .references(() => posts.id, {
        onDelete: "cascade",
        onUpdate: "cascade",
      }),
    programmeId: text("programmeId")
      .notNull()
      .references(() => programmes.id, {
        onDelete: "restrict",
        onUpdate: "cascade",
      }),
    programmeYear: integer("programmeYear").notNull(),
  },
  ({ postId, programmeId, programmeYear }) => ({
    compositePK: primaryKey({
      columns: [postId, programmeId, programmeYear],
    }),
  })
);

export const events = pgTable("event", {
  id: text("id")
    .primaryKey()
    .$defaultFn(() => crypto.randomUUID()),
  title: varchar("title", { length: 255 }).notNull(),
  content: text("content"),
  media: jsonb("media").$type<{
    [key: number]: {
      url: string;
      blur: string | null;
      width: number | null;
      height: number | null;
      duration: number | null;
    };
  }>(),
  organizers: jsonb("organizers").$type<{
    [key: number]: {
      name: string;
      url: string;
      image: {
        url: string | null;
        blur: string | null;
        width: number | null;
        height: number | null;
      };
    };
  }>(),
  location: varchar("location", { length: 255 }),
  date: timestamp("date"),
  startTime: varchar("startTime", { length: 10 }),
  endTime: varchar("endTime", { length: 10 }),
  userId: text("userId")
    .notNull()
    .references(() => users.id, {
      onDelete: "restrict",
      onUpdate: "cascade",
    }),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
  updatedAt: timestamp("updatedAt")
    .defaultNow()
    .notNull()
    .$onUpdateFn(() => new Date()),
});

export const eventCategories = pgTable(
  "event_categories",
  {
    eventId: text("eventId")
      .notNull()
      .references(() => events.id, {
        onDelete: "cascade",
        onUpdate: "cascade",
      }),
    categoryId: integer("categoryId")
      .notNull()
      .references(() => categories.id, {
        onDelete: "restrict",
        onUpdate: "cascade",
      }),
  },
  ({ eventId, categoryId }) => ({
    compositePK: primaryKey({
      columns: [eventId, categoryId],
    }),
  })
);

export const feedbackTypes = pgTable("feedback_type", {
  name: varchar("name").primaryKey().unique().notNull(),
});

export const feedbacks = pgTable("feedback", {
  id: text("id")
    .primaryKey()
    .$defaultFn(() => crypto.randomUUID()),
  title: text("title").notNull(),
  description: text("description").notNull(),
  userId: text("userId")
    .notNull()
    .references(() => users.id, {
      onDelete: "restrict",
      onUpdate: "cascade",
    }),
  typeId: varchar("typeId", { length: 255 })
    .notNull()
    .references(() => feedbackTypes.name, {
      onDelete: "cascade",
      onUpdate: "cascade",
    }),
  status: varchar("status", { length: 255 })
    .notNull()
    .default("submitted")
    .$type<"submitted" | "pending" | "reviewed">(),
  reviewDate: timestamp("reviewDate"),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
  updatedAt: timestamp("updatedAt")
    .defaultNow()
    .notNull()
    .$onUpdateFn(() => new Date()),
});

export const chats = pgTable("chat", {
  id: text("id")
    .primaryKey()
    .$defaultFn(() => crypto.randomUUID()),
  name: varchar("name", { length: 255 }).notNull(),
  description: text("description"),
  image: json("image").$type<{
    url: string;
    blur: string | null;
    width: number | null;
    height: number | null;
  }>(),
  type: varchar("type", { length: 255 }).notNull().$type<"chat" | "group">(),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
  updatedAt: timestamp("updatedAt")
    .defaultNow()
    .notNull()
    .$onUpdateFn(() => new Date()),
});

export const messages = pgTable("message", {
  id: text("id")
    .primaryKey()
    .$defaultFn(() => crypto.randomUUID()),
  content: text("content"),
  media: json("media").$type<{
    url: string;
    blur: string | null;
    width: number | null;
    height: number | null;
    duration: number | null;
  }>(),
  userId: text("userId")
    .notNull()
    .references(() => users.id, {
      onDelete: "cascade",
      onUpdate: "cascade",
    }),
  chatId: text("chatId")
    .notNull()
    .references(() => chats.id, {
      onDelete: "cascade",
      onUpdate: "cascade",
    }),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
  updatedAt: timestamp("updatedAt")
    .defaultNow()
    .notNull()
    .$onUpdateFn(() => new Date()),
});

export const chatMembers = pgTable(
  "chat_members",
  {
    chatId: text("chatId")
      .notNull()
      .references(() => chats.id, {
        onDelete: "cascade",
        onUpdate: "cascade",
      }),
    userId: text("userId")
      .notNull()
      .references(() => users.id, {
        onDelete: "cascade",
        onUpdate: "cascade",
      }),
    isAdmin: boolean("isAdmin").notNull().default(false),
    createdAt: timestamp("createdAt").defaultNow().notNull(),
    updatedAt: timestamp("updatedAt")
      .defaultNow()
      .notNull()
      .$onUpdateFn(() => new Date()),
  },
  ({ chatId, userId }) => ({
    compositePK: primaryKey({
      columns: [chatId, userId],
    }),
  })
);

// RELATIONS

export const usersRelations = relations(users, ({ many }) => ({
  accounts: many(accounts),
  sessions: many(sessions),
  authenticators: many(authenticators),
  userRoles: many(userRoles),
  leadingUnits: many(unitLeaders),
  subscribedUnits: many(unitUsers),
  programme: many(userProgrammes),
  posts: many(posts),
  events: many(events),
  chats: many(chats),
  chatMembers: many(chatMembers),
  messages: many(messages),
}));

export const accountsRelations = relations(accounts, ({ one }) => ({
  user: one(users, {
    fields: [accounts.userId],
    references: [users.id],
  }),
}));

export const sessionRelations = relations(sessions, ({ one }) => ({
  user: one(users, {
    fields: [sessions.userId],
    references: [users.id],
  }),
}));

export const authenticatorsRelations = relations(authenticators, ({ one }) => ({
  user: one(users, {
    fields: [authenticators.userId],
    references: [users.id],
  }),
}));

export const rolesRelations = relations(roles, ({ many }) => ({
  userRoles: many(userRoles),
}));

export const userRolesRelations = relations(userRoles, ({ one }) => ({
  user: one(users, {
    fields: [userRoles.userId],
    references: [users.id],
  }),
  role: one(roles, {
    fields: [userRoles.roleId],
    references: [roles.name],
  }),
}));

export const collegeRelations = relations(colleges, ({ many }) => ({
  departments: many(departments),
  postColleges: many(postColleges),
}));

export const departmentRelations = relations(departments, ({ one, many }) => ({
  college: one(colleges, {
    fields: [departments.collegeId],
    references: [colleges.id],
  }),
  programmes: many(programmes),
  postDepartments: many(postDepartments),
}));

export const programmeRelations = relations(programmes, ({ one, many }) => ({
  department: one(departments, {
    fields: [programmes.departmentId],
    references: [departments.id],
  }),
  users: many(userProgrammes),
}));

export const userProgrammeRelations = relations(userProgrammes, ({ one }) => ({
  user: one(users, {
    fields: [userProgrammes.userId],
    references: [users.id],
  }),
  programme: one(programmes, {
    fields: [userProgrammes.programmeId],
    references: [programmes.id],
  }),
}));

export const categoryRelations = relations(categories, ({ many }) => ({
  posts: many(postCategories),
  events: many(eventCategories),
}));

export const postCategoryRelatipns = relations(postCategories, ({ one }) => ({
  post: one(posts, {
    fields: [postCategories.postId],
    references: [posts.id],
  }),
  category: one(categories, {
    fields: [postCategories.categoryId],
    references: [categories.id],
  }),
}));

export const postRelations = relations(posts, ({ one, many }) => ({
  user: one(users, {
    fields: [posts.userId],
    references: [users.id],
  }),
  postCategories: many(postCategories),
  postUnits: many(postUnits),
  postColleges: many(postColleges),
  postDepartments: many(postDepartments),
  postProgrammes: many(postProgrammes),
  postComments: many(comments),
  postLikes: many(postLikes),
}));

export const commentsRelations = relations(comments, ({ one, many }) => ({
  post: one(posts, {
    fields: [comments.postId],
    references: [posts.id],
  }),
  user: one(users, {
    fields: [comments.userId],
    references: [users.id],
  }),
}));

export const postLikesRelations = relations(postLikes, ({ one }) => ({
  post: one(posts, {
    fields: [postLikes.postId],
    references: [posts.id],
  }),
  user: one(users, {
    fields: [postLikes.userId],
    references: [users.id],
  }),
}));

export const unitTypeRelations = relations(unitTypes, ({ many }) => ({
  units: many(units),
}));

export const unitRelations = relations(units, ({ many, one }) => ({
  unitType: one(unitTypes, {
    fields: [units.unitTypeId],
    references: [unitTypes.id],
  }),
  subscribers: many(unitUsers),
  posts: many(postUnits),
  leaders: many(unitLeaders),
}));

export const unitUserRelations = relations(unitUsers, ({ one }) => ({
  user: one(users, {
    fields: [unitUsers.userId],
    references: [users.id],
  }),
  unit: one(units, {
    fields: [unitUsers.unitId],
    references: [units.id],
  }),
}));

export const unitLeaderRelations = relations(unitLeaders, ({ one }) => ({
  user: one(users, {
    fields: [unitLeaders.userId],
    references: [users.id],
  }),
  unit: one(units, {
    fields: [unitLeaders.unitId],
    references: [units.id],
  }),
}));

export const postUnitRelatipns = relations(postUnits, ({ one }) => ({
  post: one(posts, {
    fields: [postUnits.postId],
    references: [posts.id],
  }),
  unit: one(units, {
    fields: [postUnits.unitId],
    references: [units.id],
  }),
}));

export const postCollegeRelatipns = relations(postColleges, ({ one }) => ({
  post: one(posts, {
    fields: [postColleges.postId],
    references: [posts.id],
  }),
  college: one(colleges, {
    fields: [postColleges.collegeId],
    references: [colleges.id],
  }),
}));

export const postDepartmentRelatipns = relations(
  postDepartments,
  ({ one }) => ({
    post: one(posts, {
      fields: [postDepartments.postId],
      references: [posts.id],
    }),
    department: one(departments, {
      fields: [postDepartments.departmentId],
      references: [departments.id],
    }),
  })
);

export const postProgrammeRelatipns = relations(postProgrammes, ({ one }) => ({
  post: one(posts, {
    fields: [postProgrammes.postId],
    references: [posts.id],
  }),
  programme: one(programmes, {
    fields: [postProgrammes.programmeId],
    references: [programmes.id],
  }),
}));

export const eventsRelations = relations(events, ({ one, many }) => ({
  event: one(users, {
    fields: [events.userId],
    references: [users.id],
  }),
  categories: many(eventCategories),
}));

export const eventCategoryRelations = relations(eventCategories, ({ one }) => ({
  event: one(events, {
    fields: [eventCategories.eventId],
    references: [events.id],
  }),
  category: one(categories, {
    fields: [eventCategories.categoryId],
    references: [categories.id],
  }),
}));

export const feedbackTypeRelations = relations(feedbackTypes, ({ many }) => ({
  feedbacks: many(feedbacks),
}));

export const feedbackRelations = relations(feedbacks, ({ one }) => ({
  user: one(users, {
    fields: [feedbacks.userId],
    references: [users.id],
  }),
  type: one(feedbackTypes, {
    fields: [feedbacks.typeId],
    references: [feedbackTypes.name],
  }),
}));

export const chatsRelations = relations(chats, ({ many }) => ({
  messages: many(messages),
  members: many(chatMembers),
}));

export const messagesRelations = relations(messages, ({ one }) => ({
  user: one(users, {
    fields: [messages.userId],
    references: [users.id],
  }),
  chat: one(chats, {
    fields: [messages.chatId],
    references: [chats.id],
  }),
}));

export const chatMembersRelations = relations(chatMembers, ({ one }) => ({
  user: one(users, {
    fields: [chatMembers.userId],
    references: [users.id],
  }),
  chat: one(chats, {
    fields: [chatMembers.chatId],
    references: [chats.id],
  }),
}));
