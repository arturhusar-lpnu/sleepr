import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { AbstractDocumnet } from '@app/common';

@Schema({ versionKey: false })
export class UserDocument extends AbstractDocumnet {
  @Prop()
  email: string;

  @Prop()
  password: string;
}

export const UserSchema = SchemaFactory.createForClass(UserDocument);
