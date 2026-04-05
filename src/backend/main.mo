actor {
  var birthdayPerson : Text = "Unnamed";
  var birthdayMessage : Text = "Happy Birthday!";

  public shared ({ caller }) func updateBirthdayPerson(name : Text) : async () {
    birthdayPerson := name;
  };

  public shared ({ caller }) func updateBirthdayMessage(message : Text) : async () {
    birthdayMessage := message;
  };

  public query ({ caller }) func getBirthdayPerson() : async Text {
    birthdayPerson;
  };

  public query ({ caller }) func getBirthdayMessage() : async Text {
    birthdayMessage;
  };
};
