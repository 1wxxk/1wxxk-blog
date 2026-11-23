import type { ComponentType } from "react";
import type { LearnDiagramName } from "./names";
import { AccessModifiers01, AccessModifiers02 } from "./access-modifiers";
import {
  ClassesAndData01,
  ClassesAndData02,
  ClassesAndData03,
  ClassesAndData04,
  ClassesAndData05,
  ClassesAndData06,
} from "./classes-and-data";
import { Constructors01, Constructors02, Constructors04 } from "./constructors";
import {
  JvmMemoryAndStatic01,
  JvmMemoryAndStatic02,
  JvmMemoryAndStatic03,
  JvmMemoryAndStatic08,
  JvmMemoryAndStatic09,
  JvmMemoryAndStatic10,
  JvmMemoryAndStatic11,
  JvmMemoryAndStatic12,
} from "./jvm-memory-and-static";
import { ObjectOrientedProgramming01 } from "./object-oriented-programming";
import { Packages01, Packages02 } from "./packages";
import {
  PrimitiveAndReference01,
  PrimitiveAndReference02,
  PrimitiveAndReference06,
  PrimitiveAndReference07,
  PrimitiveAndReferenceShared,
} from "./primitive-and-reference";

/** Typed as a full Record: forgetting a name in names.ts fails typecheck. */
export const learnDiagrams: Record<LearnDiagramName, ComponentType> = {
  "access-modifiers/01": AccessModifiers01,
  "access-modifiers/02": AccessModifiers02,
  "classes-and-data/01": ClassesAndData01,
  "classes-and-data/02": ClassesAndData02,
  "classes-and-data/03": ClassesAndData03,
  "classes-and-data/04": ClassesAndData04,
  "classes-and-data/05": ClassesAndData05,
  "classes-and-data/06": ClassesAndData06,
  "constructors/01": Constructors01,
  "constructors/02": Constructors02,
  "constructors/04": Constructors04,
  "jvm-memory-and-static/01": JvmMemoryAndStatic01,
  "jvm-memory-and-static/02": JvmMemoryAndStatic02,
  "jvm-memory-and-static/03": JvmMemoryAndStatic03,
  "jvm-memory-and-static/08": JvmMemoryAndStatic08,
  "jvm-memory-and-static/09": JvmMemoryAndStatic09,
  "jvm-memory-and-static/10": JvmMemoryAndStatic10,
  "jvm-memory-and-static/11": JvmMemoryAndStatic11,
  "jvm-memory-and-static/12": JvmMemoryAndStatic12,
  "object-oriented-programming/01": ObjectOrientedProgramming01,
  "packages/01": Packages01,
  "packages/02": Packages02,
  "primitive-and-reference/01": PrimitiveAndReference01,
  "primitive-and-reference/02": PrimitiveAndReference02,
  // 04 and 05 were byte-identical images, so they share one diagram.
  "primitive-and-reference/04": PrimitiveAndReferenceShared,
  "primitive-and-reference/05": PrimitiveAndReferenceShared,
  "primitive-and-reference/06": PrimitiveAndReference06,
  "primitive-and-reference/07": PrimitiveAndReference07,
};
