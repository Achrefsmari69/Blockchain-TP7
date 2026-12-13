import { expect } from "chai";
import { network } from "hardhat";

const { ethers } = await network.create();

describe("Coffre", function () {
  it("enregistre le dépôt", async function () {
    const [alice] = await ethers.getSigners();
    const coffre = await ethers.deployContract("Coffre");
    await coffre.deposer({ value: ethers.parseEther("1") });
    expect(await coffre.soldes(alice.address)).to.equal(ethers.parseEther("1"));
  });

  it("rend le dépôt", async function () {
    const [alice] = await ethers.getSigners();
    const coffre = await ethers.deployContract("Coffre");
    await coffre.deposer({ value: ethers.parseEther("1") });
    await coffre.retirer();
    expect(await coffre.soldes(alice.address)).to.equal(0n);
  });

  it("Bob ne retire rien", async function () {
    const [alice, bob] = await ethers.getSigners();
    const coffre = await ethers.deployContract("Coffre");
    await expect(coffre.connect(bob).retirer()).to.be.revertedWith("rien a retirer");
  });
});